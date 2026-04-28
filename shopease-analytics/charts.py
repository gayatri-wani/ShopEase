import plotly.graph_objects as go
import plotly.express as px
import pandas as pd
import numpy as np

# ── Shared design tokens ──────────────────────────────────────
GOLD   = "#C9A84C"
DARK   = "#1C1C1E"
ROSE   = "#C4756A"
BLUE   = "#4A90D9"
GREEN  = "#3A7D44"
PURPLE = "#9B59B6"
PALETTE = [GOLD, DARK, ROSE, BLUE, GREEN, PURPLE, "#E67E22", "#1ABC9C", "#E74C3C", "#2ECC71"]
FONT   = "DM Sans, Segoe UI, sans-serif"
GRID   = "#ECECEC"
BG     = "#FAFAF8"

BASE_LAYOUT = dict(
    paper_bgcolor = "white",
    plot_bgcolor  = BG,
    font          = dict(family=FONT, color=DARK, size=12),
    legend        = dict(bgcolor="white", bordercolor=GRID, borderwidth=1, font=dict(size=11)),
    margin        = dict(l=40, r=20, t=52, b=40),
    hoverlabel    = dict(bgcolor="white", font=dict(size=12, family=FONT)),
)

def _apply(fig, title="", height=380):
    fig.update_layout(
        **BASE_LAYOUT,
        title=dict(text=title, font=dict(size=15, family=FONT, color=DARK)),
        height=height
    )
    fig.update_xaxes(showgrid=True, gridcolor=GRID, linecolor=GRID, zeroline=False)
    fig.update_yaxes(showgrid=True, gridcolor=GRID, linecolor=GRID, zeroline=False)
    return fig

def _empty(msg="No data available yet — place some orders first"):
    fig = go.Figure()
    fig.add_annotation(
        text=f"📭  {msg}",
        x=0.5, y=0.5, showarrow=False,
        font=dict(size=14, color="#8A8A8E", family=FONT),
        xref="paper", yref="paper"
    )
    fig.update_layout(
        paper_bgcolor="white",
        plot_bgcolor=BG,
        xaxis=dict(visible=False),
        yaxis=dict(visible=False),
        height=320
    )
    return fig

# ── 1. Category Revenue — Horizontal Bar ─────────────────────
def chart_category_revenue(cat_df: pd.DataFrame):
    if cat_df.empty:
        return _empty("No category data yet")
    fig = go.Figure()
    fig.add_trace(go.Bar(
        y=cat_df["category"],
        x=cat_df["total_revenue"],
        orientation="h",
        marker_color=PALETTE[:len(cat_df)],
        text=[f"₹{v:,.0f}" for v in cat_df["total_revenue"]],
        textposition="outside",
        hovertemplate="<b>%{y}</b><br>Revenue: ₹%{x:,.0f}<extra></extra>"
    ))
    return _apply(fig, "📦 Revenue by Category  —  Frequency Analysis", 360)

# ── 2. Category Units Sold — Bar ─────────────────────────────
def chart_category_units(cat_df: pd.DataFrame):
    if cat_df.empty:
        return _empty()
    fig = px.bar(
        cat_df, x="category", y="units_sold",
        color="category",
        color_discrete_sequence=PALETTE,
        text="units_sold",
        labels={"category": "Category", "units_sold": "Units Sold"}
    )
    fig.update_traces(textposition="outside")
    fig.update_layout(showlegend=False)
    return _apply(fig, "📊 Units Sold per Category")

# ── 3. Revenue Share — Donut ──────────────────────────────────
def chart_revenue_share(cat_df: pd.DataFrame):
    if cat_df.empty:
        return _empty()
    fig = go.Figure(go.Pie(
        labels=cat_df["category"],
        values=cat_df["total_revenue"],
        hole=0.58,
        marker_colors=PALETTE[:len(cat_df)],
        textinfo="percent+label",
        hovertemplate="<b>%{label}</b><br>Revenue: ₹%{value:,.0f}<br>Share: %{percent}<extra></extra>"
    ))
    total = cat_df["total_revenue"].sum()
    fig.add_annotation(
        text=f"<b>₹{total:,.0f}</b><br>Total",
        x=0.5, y=0.5, showarrow=False,
        font=dict(size=13, family=FONT)
    )
    return _apply(fig, "🎯 Revenue Share by Category", 380)

# ── 4. Pareto Chart (Bar + Cumulative Line) ───────────────────
def chart_pareto(pareto_df: pd.DataFrame):
    if pareto_df.empty:
        return _empty("No sales data yet — place some orders first")
    names = [n[:20] + "…" if len(n) > 20 else n for n in pareto_df["product_name"]]
    colors = [GOLD if v else "#E0D8C8" for v in pareto_df["is_vital_few"]]
    fig = go.Figure()
    fig.add_trace(go.Bar(
        x=names,
        y=pareto_df["revenue"],
        marker_color=colors,
        name="Revenue ₹",
        text=[f"₹{v:,.0f}" for v in pareto_df["revenue"]],
        textposition="outside",
        hovertemplate="<b>%{x}</b><br>Revenue: ₹%{y:,.0f}<extra></extra>",
        yaxis="y"
    ))
    fig.add_trace(go.Scatter(
        x=names,
        y=pareto_df["cumulative_pct"],
        mode="lines+markers",
        name="Cumulative %",
        line=dict(color=ROSE, width=2.5),
        marker=dict(size=5, color=ROSE),
        hovertemplate="Cumulative: %{y:.1f}%<extra></extra>",
        yaxis="y2"
    ))
    fig.add_hline(
        y=80, line_dash="dash", line_color=ROSE,
        annotation_text="80% threshold",
        annotation_position="top right",
        yref="y2"
    )
    fig.update_layout(
        yaxis=dict(title="Revenue ₹", showgrid=True, gridcolor=GRID),
        yaxis2=dict(
            title="Cumulative %", overlaying="y", side="right",
            range=[0, 105], showgrid=False, ticksuffix="%"
        ),
        legend=dict(x=0.01, y=0.98),
        xaxis=dict(tickangle=-35),
    )
    return _apply(fig, "🏆 Pareto Analysis — Top Products (80/20 Rule)", 420)

# ── 5. RFM Segment Bar ────────────────────────────────────────
def chart_rfm_segments(rfm_df: pd.DataFrame):
    if rfm_df.empty:
        return _empty("Not enough order data for RFM segmentation")
    seg_counts = rfm_df["segment"].value_counts().reset_index()
    seg_counts.columns = ["segment", "count"]
    seg_colors = {
        "🏆 Champions":    GOLD,
        "💛 Loyal":        GREEN,
        "🆕 New Customers": BLUE,
        "⚠ At Risk":       ROSE,
        "💤 Lost":         "#8A8A8E",
        "🎯 Potential":    PURPLE
    }
    colors = [seg_colors.get(s, GOLD) for s in seg_counts["segment"]]
    fig = go.Figure(go.Bar(
        x=seg_counts["segment"],
        y=seg_counts["count"],
        marker_color=colors,
        text=seg_counts["count"],
        textposition="outside",
        hovertemplate="<b>%{x}</b><br>Customers: %{y}<extra></extra>"
    ))
    return _apply(fig, "🧠 RFM Customer Segmentation  —  Machine Learning", 380)

# ── 6. RFM Scatter ────────────────────────────────────────────
def chart_rfm_scatter(rfm_df: pd.DataFrame):
    if rfm_df.empty:
        return _empty()
    seg_colors = {
        "🏆 Champions":    GOLD,
        "💛 Loyal":        GREEN,
        "🆕 New Customers": BLUE,
        "⚠ At Risk":       ROSE,
        "💤 Lost":         "#CCCCCC",
        "🎯 Potential":    PURPLE
    }
    fig = px.scatter(
        rfm_df, x="frequency", y="monetary",
        color="segment",
        color_discrete_map=seg_colors,
        size="rfm_score",
        size_max=28,
        hover_data={"customer_email": True, "rfm_score": True},
        labels={
            "frequency": "Purchase Frequency",
            "monetary":  "Total Spend ₹",
            "segment":   "Segment"
        },
    )
    return _apply(fig, "🔍 RFM Scatter — Frequency vs Spend", 400)

# ── 7. Top Cities — Bar ───────────────────────────────────────
def chart_top_cities(city_df: pd.DataFrame):
    if city_df.empty:
        return _empty("No city data yet — orders need city information")
    fig = px.bar(
        city_df, x="city", y="revenue",
        color="orders",
        color_continuous_scale=[[0, "#F5F0E8"], [0.5, GOLD], [1, "#7A5010"]],
        text=[f"₹{v:,.0f}" for v in city_df["revenue"]],
        hover_data={"orders": True, "customers": True},
        labels={"city": "City", "revenue": "Revenue ₹", "orders": "Orders"}
    )
    fig.update_traces(textposition="outside")
    fig.update_coloraxes(colorbar_title="Orders")
    return _apply(fig, "🌍 Top Cities by Revenue  —  Geographic Clustering", 380)

# ── 8. State Revenue — Horizontal Bar ────────────────────────
def chart_state_revenue(state_df: pd.DataFrame):
    if state_df.empty:
        return _empty("No state data yet")
    df = state_df.head(12)
    fig = go.Figure(go.Bar(
        y=df["state"],
        x=df["revenue"],
        orientation="h",
        marker=dict(
            color=df["revenue"],
            colorscale=[[0, "#F5F0E8"], [0.5, GOLD], [1, "#7A5010"]],
            showscale=True,
            colorbar=dict(title="Revenue")
        ),
        text=[f"₹{v:,.0f}" for v in df["revenue"]],
        textposition="outside",
        customdata=df[["orders", "customers"]].values,
        hovertemplate="<b>%{y}</b><br>Revenue: ₹%{x:,.0f}<br>Orders: %{customdata[0]}<br>Customers: %{customdata[1]}<extra></extra>"
    ))
    return _apply(fig, "🗺 State-wise Revenue Distribution", 400)

# ── 9. Payment Method — Donut ─────────────────────────────────
def chart_payment_donut(pay_df: pd.DataFrame):
    if pay_df.empty:
        return _empty("No payment data yet")
    fig = go.Figure(go.Pie(
        labels=pay_df["label"],
        values=pay_df["count"],
        hole=0.55,
        marker_colors=PALETTE[:len(pay_df)],
        textinfo="percent+label",
        hovertemplate="<b>%{label}</b><br>Orders: %{value}<br>%{percent}<extra></extra>"
    ))
    fig.add_annotation(
        text=f"<b>{pay_df['count'].sum()}</b><br>Orders",
        x=0.5, y=0.5, showarrow=False,
        font=dict(size=14, family=FONT)
    )
    return _apply(fig, "💳 Payment Method Breakdown", 360)

# ── 10. Payment Revenue Bar ───────────────────────────────────
def chart_payment_revenue(pay_df: pd.DataFrame):
    if pay_df.empty:
        return _empty()
    fig = px.bar(
        pay_df, x="label", y="revenue",
        color="label",
        color_discrete_sequence=PALETTE,
        text=[f"₹{v:,.0f}" for v in pay_df["revenue"]],
        labels={"label": "Method", "revenue": "Revenue ₹"}
    )
    fig.update_traces(textposition="outside")
    fig.update_layout(showlegend=False)
    return _apply(fig, "💰 Revenue by Payment Method")

# ── 11. Revenue Trend — Line + MA ────────────────────────────
def chart_revenue_trend(ts: dict):
    daily = ts.get("daily", pd.DataFrame())
    if daily.empty:
        return _empty("No order timeline data yet")
    fig = go.Figure()
    fig.add_trace(go.Bar(
        x=daily["date"],
        y=daily["revenue"],
        marker_color="rgba(201,168,76,.35)",
        name="Daily Revenue",
        hovertemplate="%{x}<br>₹%{y:,.0f}<extra></extra>"
    ))
    fig.add_trace(go.Scatter(
        x=daily["date"],
        y=daily["ma7"],
        mode="lines",
        name="7-Day Moving Avg",
        line=dict(color=GOLD, width=2.5),
        hovertemplate="7-Day MA: ₹%{y:,.0f}<extra></extra>"
    ))
    fig.update_layout(
        legend=dict(x=0.01, y=0.98, orientation="h"),
        hovermode="x unified"
    )
    return _apply(fig, "📈 Revenue Trend — Daily & 7-Day Moving Average  (Time Series)", 400)

# ── 12. Monthly Revenue Bar ───────────────────────────────────
def chart_monthly_revenue(ts: dict):
    monthly = ts.get("monthly", pd.DataFrame())
    if monthly.empty:
        return _empty()
    fig = go.Figure()
    fig.add_trace(go.Bar(
        x=monthly["month"],
        y=monthly["revenue"],
        marker_color=GOLD,
        name="Revenue",
        text=[f"₹{v:,.0f}" for v in monthly["revenue"]],
        textposition="outside"
    ))
    fig.add_trace(go.Scatter(
        x=monthly["month"],
        y=monthly["orders"],
        mode="lines+markers",
        name="Orders",
        line=dict(color=DARK, width=2),
        yaxis="y2"
    ))
    fig.update_layout(
        yaxis=dict(title="Revenue ₹"),
        yaxis2=dict(
            title="Orders", overlaying="y",
            side="right", showgrid=False
        ),
        hovermode="x unified"
    )
    return _apply(fig, "📅 Monthly Revenue & Orders", 380)

# ── 13. Order Heatmap — Day × Hour ───────────────────────────
def chart_order_heatmap(ts: dict):
    hm = ts.get("heatmap", pd.DataFrame())
    if hm.empty:
        return _empty("Need more orders for heatmap analysis")
    fig = go.Figure(go.Heatmap(
        z=hm.values,
        x=[f"{h:02d}:00" for h in hm.columns],
        y=hm.index.tolist(),
        colorscale=[[0, "#FAF7F2"], [0.5, GOLD], [1, "#7A5010"]],
        hovertemplate="<b>%{y}</b> at <b>%{x}</b><br>Orders: %{z}<extra></extra>",
        colorbar=dict(title="Orders")
    ))
    return _apply(fig, "🕐 Order Activity Heatmap — Day vs Hour", 360)

# ── 14. User Growth Curve ─────────────────────────────────────
def chart_user_growth(user_df: pd.DataFrame):
    if user_df.empty:
        return _empty("No user data yet")
    fig = go.Figure()
    fig.add_trace(go.Scatter(
        x=user_df["date"],
        y=user_df["cumulative"],
        fill="tozeroy",
        fillcolor="rgba(28,28,30,.08)",
        line=dict(color=DARK, width=2.5),
        name="Total Users",
        hovertemplate="%{x}<br>Total Users: %{y}<extra></extra>"
    ))
    fig.add_trace(go.Bar(
        x=user_df["date"],
        y=user_df["new_users"],
        marker_color=GOLD,
        name="New Signups",
        hovertemplate="%{x}<br>New: %{y}<extra></extra>"
    ))
    fig.update_layout(legend=dict(x=0.01, y=0.98, orientation="h"))
    return _apply(fig, "👥 User Growth — Cumulative Registrations", 380)

# ── 15. Market Basket ─────────────────────────────────────────
def chart_market_basket(basket_df: pd.DataFrame):
    if basket_df.empty:
        return _empty("Need more multi-item orders for basket analysis")
    labels = []
    for _, r in basket_df.iterrows():
        a = r["item_a"][:15] + "…" if len(r["item_a"]) > 15 else r["item_a"]
        b = r["item_b"][:15] + "…" if len(r["item_b"]) > 15 else r["item_b"]
        labels.append(f"{a} ↔ {b}")
    fig = go.Figure(go.Bar(
        x=basket_df["co_count"],
        y=labels,
        orientation="h",
        marker_color=PURPLE,
        text=basket_df["co_count"],
        textposition="outside",
        hovertemplate="<b>%{y}</b><br>Bought together: %{x} times<extra></extra>"
    ))
    return _apply(fig, "🛒 Market Basket Analysis — Frequently Bought Together  (Apriori)", 380)

# ── 16. Price vs Units Sold ───────────────────────────────────
def chart_price_elasticity(price_df: pd.DataFrame):
    if price_df.empty:
        return _empty()
    fig = px.scatter(
        price_df,
        x="avg_price",
        y="total_units",
        size="total_revenue",
        color="category",
        color_discrete_sequence=PALETTE,
        text="category",
        labels={
            "avg_price":    "Avg Price ₹",
            "total_units":  "Units Sold",
            "category":     "Category"
        },
        hover_data={"total_revenue": True}
    )
    fig.update_traces(textposition="top center")
    return _apply(fig, "💡 Price vs Units Sold — Price Sensitivity Analysis", 400)

# ── 17. Revenue Treemap ───────────────────────────────────────
def chart_treemap(items):
    try:
        if items is None or not isinstance(items, pd.DataFrame) or items.empty:
            return _empty("No item data yet — place some orders first")
        required = ["category", "product_name", "line_revenue"]
        for col in required:
            if col not in items.columns:
                return _empty(f"Missing column: {col}")
        df = items.groupby(["category", "product_name"])["line_revenue"].sum().reset_index()
        df = df[df["line_revenue"] > 0]
        df["root"] = "ShopEase"
        if df.empty:
            return _empty("No revenue data found in orders")
        fig = px.treemap(
            df,
            path=["root", "category", "product_name"],
            values="line_revenue",
            color="line_revenue",
            color_continuous_scale=[[0, "#F5F0E8"], [0.5, GOLD], [1, "#7A5010"]],
        )
        fig.update_traces(
            hovertemplate="<b>%{label}</b><br>Revenue: ₹%{value:,.0f}<extra></extra>",
            textinfo="label+percent entry"
        )
        fig.update_layout(margin=dict(t=50, l=5, r=5, b=5))
        return _apply(fig, "🌳 Revenue Treemap — Category → Product Drill-down", 480)
    except Exception as e:
        return _empty(f"Treemap error: {str(e)}")
