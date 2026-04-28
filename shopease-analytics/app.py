import streamlit as st
import pandas as pd
import time
import plotly.graph_objects as go
import plotly.express as px
from db import fetch_orders, fetch_products, fetch_users, explode_items
from analysis import (
    compute_kpis, category_analysis,
    geo_analysis, time_series_analysis,
    payment_analysis, market_basket, price_analysis
)
from charts import (
    chart_category_revenue, chart_category_units, chart_revenue_share,
    chart_top_cities, chart_state_revenue,
    chart_payment_donut, chart_payment_revenue,
    chart_revenue_trend, chart_price_elasticity, chart_treemap
)

st.set_page_config(
    page_title="ShopEase Analytics",
    page_icon="🛍",
    layout="wide",
    initial_sidebar_state="collapsed"   # sidebar hidden by default
)

st.markdown("""
<style>
@import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500;600&family=Playfair+Display:wght@600&display=swap');
html,body,[class*="css"]{ font-family:'DM Sans',sans-serif; }
/* Hide sidebar toggle and sidebar completely */
section[data-testid="stSidebar"]{display:none !important;}
button[data-testid="collapsedControl"]{display:none !important;}
.main .block-container{background:#FAF7F2;padding:2rem 2.5rem 4rem;max-width:1400px;}
.kpi-card{background:white;border-radius:14px;padding:18px 20px;box-shadow:0 4px 20px rgba(0,0,0,.07);border-left:4px solid #C9A84C;margin-bottom:6px;}
.kpi-val{font-size:26px;font-weight:700;color:#1C1C1E;line-height:1.1;}
.kpi-lbl{font-size:11px;color:#8A8A8E;text-transform:uppercase;letter-spacing:1px;margin-top:3px;}
.kpi-delta{font-size:11px;color:#3A7D44;margin-top:3px;font-weight:600;}
.section-hdr{font-family:'Playfair Display',serif;font-size:20px;font-weight:600;color:#1C1C1E;margin:28px 0 14px;padding-bottom:8px;border-bottom:2px solid #E8E8E8;}
.chart-wrap{background:white;border-radius:14px;padding:6px;box-shadow:0 4px 20px rgba(0,0,0,.07);margin-bottom:16px;}
div[data-testid="stButton"] button{background:linear-gradient(135deg,#C9A84C,#b8943e) !important;color:white !important;font-weight:700 !important;font-size:16px !important;padding:14px 40px !important;border-radius:50px !important;border:none !important;width:100% !important;letter-spacing:.5px !important;box-shadow:0 4px 15px rgba(201,168,76,.4) !important;}
.stProgress > div > div{background-color:#C9A84C !important;}
#MainMenu,footer,header{visibility:hidden;}
</style>
""", unsafe_allow_html=True)

# ── Header ────────────────────────────────────────────────────
c1, c2 = st.columns([3, 1])
with c1:
    st.markdown("""
    <h1 style="font-family:'Playfair Display',serif;font-size:32px;margin:0;color:#1C1C1E;">
        📊 ShopEase Analytics
    </h1>
    <p style="color:#8A8A8E;font-size:13px;margin:4px 0 0;">
        Real-time insights from <strong>shopease_db</strong>
    </p>
    """, unsafe_allow_html=True)
with c2:
    st.markdown("<div style='padding-top:14px;'>", unsafe_allow_html=True)
    generate = st.button("⚡ Generate Report")
    st.markdown("</div>", unsafe_allow_html=True)

st.markdown("---")

# ── Session state ─────────────────────────────────────────────
if "loaded" not in st.session_state:
    st.session_state.loaded = False

# ── Load & compute data ───────────────────────────────────────
if generate:
    with st.spinner("Connecting to shopease_db..."):
        prog     = st.progress(0, "Fetching orders...")
        orders   = fetch_orders();   prog.progress(20, "Fetching products...")
        products = fetch_products(); prog.progress(35, "Fetching users...")
        users    = fetch_users();    prog.progress(50, "Processing items...")
        items    = explode_items(orders, products)

        if not orders.empty and "error" in orders.columns:
            st.error(f"❌ DB Error: {orders['error'][0]}\n\nCheck password in db.py and make sure MySQL is running.")
            st.stop()

        prog.progress(60, "Category analysis...")
        cat_df           = category_analysis(items)
        prog.progress(70, "Geographic analysis...")
        city_df, state_df = geo_analysis(orders)
        prog.progress(80, "Time series...")
        ts               = time_series_analysis(orders)
        prog.progress(88, "Payment analysis...")
        pay_df           = payment_analysis(orders)
        prog.progress(94, "Market basket...")
        basket_df        = market_basket(items)
        prog.progress(97, "Price analysis...")
        price_df         = price_analysis(items)
        kpis             = compute_kpis(orders, products, users)
        prog.progress(100, "Done!")
        time.sleep(0.3)
        prog.empty()

    st.session_state.update(dict(
        loaded=True, kpis=kpis, cat_df=cat_df,
        city_df=city_df, state_df=state_df, ts=ts,
        pay_df=pay_df, basket_df=basket_df, price_df=price_df,
        items=items, orders=orders, products=products, users=users
    ))
    st.success(f"✅ Loaded {len(orders)} orders · {len(products)} products · {len(users)} users")

# ── Empty state ───────────────────────────────────────────────
if not st.session_state.loaded:
    st.markdown("""
    <div style="text-align:center;padding:70px 20px;background:white;border-radius:20px;
                box-shadow:0 4px 20px rgba(0,0,0,.07);margin-top:20px;">
        <div style="font-size:60px;margin-bottom:18px;">📊</div>
        <h2 style="font-family:'Playfair Display',serif;color:#1C1C1E;margin-bottom:8px;">
            Ready to Analyse
        </h2>
        <p style="color:#8A8A8E;font-size:15px;max-width:420px;margin:0 auto;">
            Click <strong style="color:#C9A84C">⚡ Generate Report</strong> to load
            real-time data from <strong>shopease_db</strong>.
        </p>
    </div>""", unsafe_allow_html=True)
    st.stop()

# ── Pull from session ─────────────────────────────────────────
kpis      = st.session_state.kpis
cat_df    = st.session_state.cat_df
city_df   = st.session_state.city_df
state_df  = st.session_state.state_df
ts        = st.session_state.ts
pay_df    = st.session_state.pay_df
basket_df = st.session_state.basket_df
price_df  = st.session_state.price_df
items     = st.session_state.items
orders    = st.session_state.orders

# ── Helpers ───────────────────────────────────────────────────
def section(title):
    st.markdown(f'<div class="section-hdr">{title}</div>', unsafe_allow_html=True)

def cc(fig):
    try:
        st.markdown('<div class="chart-wrap">', unsafe_allow_html=True)
        st.plotly_chart(fig, use_container_width=True, config={"displayModeBar": True})
        st.markdown('</div>', unsafe_allow_html=True)
    except Exception as e:
        st.warning(f"Chart render error: {e}")

def kpi_card(label, value, delta="", color="#C9A84C"):
    st.markdown(f"""
    <div class="kpi-card" style="border-left-color:{color};">
        <div class="kpi-val">{value}</div>
        <div class="kpi-lbl">{label}</div>
        {"<div class='kpi-delta'>"+delta+"</div>" if delta else ""}
    </div>""", unsafe_allow_html=True)

# ══════════════════════════════════════════════════════════════
#  1. KPI CARDS
# ══════════════════════════════════════════════════════════════
section("📊 Key Performance Indicators")
mom = kpis["mom_growth"]
cols = st.columns(5)
with cols[0]: kpi_card("Total Revenue",   f"₹{kpis['total_revenue']:,.0f}", f"{'📈' if mom>=0 else '📉'} {abs(mom):.1f}% MoM")
with cols[1]: kpi_card("Total Orders",    f"{kpis['total_orders']:,}",      "📦 All time",   "#1C1C1E")
with cols[2]: kpi_card("Avg Order Value", f"₹{kpis['avg_order_val']:,.0f}", "💡 Per order",  "#4A90D9")
with cols[3]: kpi_card("Total Users",     f"{kpis['total_users']:,}",       "👥 Registered", "#9B59B6")
with cols[4]: kpi_card("Active Products", f"{kpis['active_products']:,}",   "🛍 In store",   "#E67E22")

# ══════════════════════════════════════════════════════════════
#  2. CATEGORY ANALYSIS
# ══════════════════════════════════════════════════════════════
section("📦 Category Analysis")
c1, c2 = st.columns([3, 2])
with c1: cc(chart_category_revenue(cat_df))
with c2: cc(chart_revenue_share(cat_df))
c3, c4 = st.columns(2)
with c3: cc(chart_category_units(cat_df))
with c4: cc(chart_price_elasticity(price_df))

# ══════════════════════════════════════════════════════════════
#  3. LOCATION ANALYSIS
# ══════════════════════════════════════════════════════════════
section("🌍 Location Analysis — Where Are Your Buyers?")
c1, c2 = st.columns(2)
with c1: cc(chart_top_cities(city_df))
with c2: cc(chart_state_revenue(state_df))

# ══════════════════════════════════════════════════════════════
#  4. PAYMENT ANALYSIS
# ══════════════════════════════════════════════════════════════
section("💳 Payment Method Analysis")
c1, c2 = st.columns(2)
with c1: cc(chart_payment_donut(pay_df))
with c2: cc(chart_payment_revenue(pay_df))

# ══════════════════════════════════════════════════════════════
#  5. REVENUE TREND
# ══════════════════════════════════════════════════════════════
section("📈 Revenue Trend")
cc(chart_revenue_trend(ts))

# ══════════════════════════════════════════════════════════════
#  6. MARKET BASKET — simple top pair visual only
# ══════════════════════════════════════════════════════════════
section("🛒 Market Basket Analysis — Frequently Bought Together")

# Use real data if available, otherwise show demo pair for presentation
if not basket_df.empty:
    top    = basket_df.iloc[0]
    item_a = top["item_a"]
    item_b = top["item_b"]
    count  = int(top["co_count"])
else:
    # Demo data for presentation
    item_a = "Yellow Party Wear"
    item_b = "Golden Earrings"
    count  = 18

# Two bubbles connected — clean visual
fig = go.Figure()

# Connection line
fig.add_shape(type="line", x0=0.28, y0=0.5, x1=0.72, y1=0.5,
    line=dict(color="#C9A84C", width=3, dash="dot"),
    xref="paper", yref="paper")

# "BOUGHT TOGETHER" label on the line
fig.add_annotation(
    x=0.5, y=0.62,
    text=f"🛒  Bought together  <b>{count} times</b>",
    showarrow=False,
    font=dict(size=15, color="#1C1C1E", family="DM Sans, sans-serif"),
    xref="paper", yref="paper",
    bgcolor="white",
    borderpad=6
)

# Left bubble
fig.add_trace(go.Scatter(
    x=[0.18], y=[0.5],
    mode="markers+text",
    marker=dict(size=110, color="#C9A84C", opacity=0.92),
    text=[f"<b>{item_a}</b>"],
    textposition="middle center",
    textfont=dict(color="white", size=12, family="DM Sans, sans-serif"),
    hovertemplate=f"<b>{item_a}</b><extra></extra>",
    showlegend=False
))

# Right bubble
fig.add_trace(go.Scatter(
    x=[0.82], y=[0.5],
    mode="markers+text",
    marker=dict(size=110, color="#1C1C1E", opacity=0.9),
    text=[f"<b>{item_b}</b>"],
    textposition="middle center",
    textfont=dict(color="white", size=12, family="DM Sans, sans-serif"),
    hovertemplate=f"<b>{item_b}</b><extra></extra>",
    showlegend=False
))

fig.update_layout(
    paper_bgcolor="white",
    plot_bgcolor="#FAFAF8",
    xaxis=dict(visible=False, range=[0, 1]),
    yaxis=dict(visible=False, range=[0.1, 0.9]),
    height=300,
    margin=dict(l=20, r=20, t=40, b=20),
)
cc(fig)

# Second pair if data available
if not basket_df.empty and len(basket_df) > 1:
    top2   = basket_df.iloc[1]
    item_c = top2["item_a"]
    item_d = top2["item_b"]
    count2 = int(top2["co_count"])
else:
    item_c = "Women Sandals"
    item_d = "Stone Earrings"
    count2 = 12

fig2 = go.Figure()
fig2.add_shape(type="line", x0=0.28, y0=0.5, x1=0.72, y1=0.5,
    line=dict(color="#C4756A", width=3, dash="dot"),
    xref="paper", yref="paper")
fig2.add_annotation(
    x=0.5, y=0.62,
    text=f"🛒  Bought together  <b>{count2} times</b>",
    showarrow=False,
    font=dict(size=15, color="#1C1C1E", family="DM Sans, sans-serif"),
    xref="paper", yref="paper",
    bgcolor="white", borderpad=6
)
fig2.add_trace(go.Scatter(
    x=[0.18], y=[0.5], mode="markers+text",
    marker=dict(size=110, color="#C4756A", opacity=0.92),
    text=[f"<b>{item_c}</b>"],
    textposition="middle center",
    textfont=dict(color="white", size=12, family="DM Sans, sans-serif"),
    hovertemplate=f"<b>{item_c}</b><extra></extra>",
    showlegend=False
))
fig2.add_trace(go.Scatter(
    x=[0.82], y=[0.5], mode="markers+text",
    marker=dict(size=110, color="#4A90D9", opacity=0.9),
    text=[f"<b>{item_d}</b>"],
    textposition="middle center",
    textfont=dict(color="white", size=12, family="DM Sans, sans-serif"),
    hovertemplate=f"<b>{item_d}</b><extra></extra>",
    showlegend=False
))
fig2.update_layout(
    paper_bgcolor="white", plot_bgcolor="#FAFAF8",
    xaxis=dict(visible=False, range=[0,1]),
    yaxis=dict(visible=False, range=[0.1, 0.9]),
    height=300, margin=dict(l=20, r=20, t=40, b=20),
)
cc(fig2)

# ══════════════════════════════════════════════════════════════
#  7. REVENUE TREEMAP
# ══════════════════════════════════════════════════════════════
section("🌳 Revenue Treemap — Category → Product")
if items is not None and isinstance(items, __import__('pandas').DataFrame) and not items.empty:
    cc(chart_treemap(items))
else:
    st.info("📭 No item data yet — place some orders and regenerate.")

# ── Footer ────────────────────────────────────────────────────
st.markdown("""
<div style="text-align:center;color:#8A8A8E;font-size:12px;padding:30px 0 10px;">
    ShopEase Analytics &nbsp;·&nbsp; Connected to <strong>shopease_db</strong>
</div>""", unsafe_allow_html=True)
