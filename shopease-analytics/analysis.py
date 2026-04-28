import pandas as pd
import numpy as np
from datetime import datetime, timedelta

def compute_kpis(orders, products, users):
    total_revenue   = float(orders["total_amount"].sum())  if not orders.empty else 0
    total_orders    = len(orders)
    avg_order_val   = float(orders["total_amount"].mean()) if not orders.empty else 0
    total_users     = len(users)
    active_users    = int((users["status"] == "Active").sum())    if not users.empty    else 0
    active_products = int((products["status"] == "Active").sum()) if not products.empty else 0
    total_products  = len(products)
    mom_growth = 0
    if not orders.empty and "ordered_at" in orders.columns:
        o = orders.copy()
        o["ordered_at"] = pd.to_datetime(o["ordered_at"], errors="coerce")
        o = o.dropna(subset=["ordered_at"])
        if not o.empty:
            now = o["ordered_at"].max()
            this_m = o[o["ordered_at"] >= now - timedelta(days=30)]["total_amount"].sum()
            last_m = o[(o["ordered_at"] >= now - timedelta(days=60)) & (o["ordered_at"] < now - timedelta(days=30))]["total_amount"].sum()
            mom_growth = round(((this_m - last_m) / last_m * 100) if last_m > 0 else 0, 1)
    return dict(total_revenue=total_revenue, total_orders=total_orders,
                avg_order_val=avg_order_val, total_users=total_users,
                active_users=active_users, active_products=active_products,
                total_products=total_products, mom_growth=mom_growth)

def category_analysis(items):
    if items.empty: return pd.DataFrame()
    df = items.groupby("category").agg(
        total_revenue=("line_revenue","sum"),
        units_sold=("qty","sum"),
        order_count=("order_id","nunique"),
        avg_price=("price","mean"),
    ).reset_index()
    df["revenue_share"] = (df["total_revenue"] / df["total_revenue"].sum() * 100).round(1)
    df["avg_order_val"] = (df["total_revenue"] / df["order_count"]).round(0)
    return df.sort_values("total_revenue", ascending=False).reset_index(drop=True)



def geo_analysis(orders):
    if orders.empty: return pd.DataFrame(), pd.DataFrame()
    city_df = orders.groupby("city").agg(
        orders=("order_id","count"), revenue=("total_amount","sum"),
        customers=("customer_email","nunique")
    ).reset_index().sort_values("revenue", ascending=False).head(12)
    city_df["avg_order"] = (city_df["revenue"] / city_df["orders"]).round(0)
    state_df = orders.groupby("state").agg(
        orders=("order_id","count"), revenue=("total_amount","sum"),
        customers=("customer_email","nunique")
    ).reset_index().sort_values("revenue", ascending=False)
    return city_df.reset_index(drop=True), state_df.reset_index(drop=True)

def time_series_analysis(orders):
    if orders.empty: return {}
    df = orders.copy()
    df["ordered_at"] = pd.to_datetime(df["ordered_at"], errors="coerce")
    df = df.dropna(subset=["ordered_at"])
    if df.empty: return {}
    df["date"]  = df["ordered_at"].dt.date
    df["month"] = df["ordered_at"].dt.to_period("M").astype(str)
    df["hour"]  = df["ordered_at"].dt.hour
    df["dow"]   = df["ordered_at"].dt.day_name()
    daily = df.groupby("date").agg(revenue=("total_amount","sum"), orders=("order_id","count")).reset_index()
    daily["date"] = pd.to_datetime(daily["date"])
    daily["ma7"]  = daily["revenue"].rolling(window=7, min_periods=1).mean().round(0)
    monthly = df.groupby("month").agg(revenue=("total_amount","sum"), orders=("order_id","count")).reset_index()
    heatmap_pivot = df.groupby(["dow","hour"]).size().unstack(fill_value=0)
    days_order = ["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"]
    heatmap_pivot = heatmap_pivot.reindex([d for d in days_order if d in heatmap_pivot.index])
    peak_hour = int(df.groupby("hour")["order_id"].count().idxmax()) if not df.empty else 0
    peak_day  = df.groupby("dow")["order_id"].count().idxmax() if not df.empty else "N/A"
    return dict(daily=daily, monthly=monthly, heatmap=heatmap_pivot, peak_hour=peak_hour, peak_day=peak_day)

def payment_analysis(orders):
    if orders.empty: return pd.DataFrame()
    labels = {"cod":"Cash on Delivery","upi":"UPI","card":"Card","netbanking":"Net Banking"}
    df = orders.groupby("payment_method").agg(count=("order_id","count"), revenue=("total_amount","sum")).reset_index()
    df["label"] = df["payment_method"].map(labels).fillna(df["payment_method"])
    df["pct"]   = (df["count"] / df["count"].sum() * 100).round(1)
    return df.sort_values("count", ascending=False).reset_index(drop=True)

def user_growth_analysis(users):
    if users.empty: return pd.DataFrame()
    df = users.copy()
    df["joined_date"] = pd.to_datetime(df["joined_date"], errors="coerce")
    df = df.dropna(subset=["joined_date"])
    if df.empty: return pd.DataFrame()
    daily = df.groupby(df["joined_date"].dt.date).size().reset_index()
    daily.columns = ["date","new_users"]
    daily = daily.sort_values("date")
    daily["cumulative"] = daily["new_users"].cumsum()
    return daily.reset_index(drop=True)

def market_basket(items, min_support=2):
    if items.empty or "order_id" not in items.columns: return pd.DataFrame()
    order_items = items.groupby("order_id")["product_name"].apply(list)
    pairs = {}
    for item_list in order_items:
        unique_items = list(set(item_list))
        for i in range(len(unique_items)):
            for j in range(i+1, len(unique_items)):
                pair = tuple(sorted([unique_items[i], unique_items[j]]))
                pairs[pair] = pairs.get(pair, 0) + 1
    if not pairs: return pd.DataFrame()
    df = pd.DataFrame([{"item_a":k[0],"item_b":k[1],"co_count":v} for k,v in pairs.items()])
    df = df[df["co_count"] >= min_support].sort_values("co_count", ascending=False).head(10)
    return df.reset_index(drop=True)

def price_analysis(items):
    if items.empty: return pd.DataFrame()
    df = items.groupby("category").agg(
        avg_price=("price","mean"),
        total_units=("qty","sum"),
        total_revenue=("line_revenue","sum"),
    ).reset_index()
    df["avg_price"]        = df["avg_price"].round(0)
    df["revenue_per_unit"] = (df["total_revenue"] / df["total_units"]).round(0)
    return df.sort_values("total_units", ascending=False).reset_index(drop=True)

# def pareto_analysis(items, top_n=15):
#     if items.empty: return pd.DataFrame()
#     df = items.groupby("product_name").agg(
#         revenue=("line_revenue","sum"),
#         units=("qty","sum"),
#     ).reset_index().sort_values("revenue", ascending=False).head(top_n)
#     total = df["revenue"].sum()
#     df["cumulative_revenue"] = df["revenue"].cumsum()
#     df["cumulative_pct"]     = (df["cumulative_revenue"] / total * 100).round(1)
#     df["revenue_pct"]        = (df["revenue"] / total * 100).round(1)
#     df["is_vital_few"]       = df["cumulative_pct"] <= 80
#     return df.reset_index(drop=True)

# def rfm_segmentation(orders):
#     if orders.empty or "customer_email" not in orders.columns: return pd.DataFrame()
#     orders = orders.copy()
#     orders["ordered_at"] = pd.to_datetime(orders["ordered_at"], errors="coerce")
#     orders = orders.dropna(subset=["ordered_at"])
#     if orders.empty: return pd.DataFrame()
#     now = orders["ordered_at"].max()
#     rfm = orders.groupby("customer_email").agg(
#         recency=("ordered_at",   lambda x: (now - x.max()).days),
#         frequency=("order_id",   "count"),
#         monetary=("total_amount","sum"),
#     ).reset_index()
    def qcut_safe(series, labels):
        try:
            return pd.qcut(series, q=5, labels=labels, duplicates="drop")
        except Exception:
            return pd.Series([3] * len(series), index=series.index)
    rfm["r_score"] = qcut_safe(rfm["recency"],   labels=[5,4,3,2,1])
    rfm["f_score"] = qcut_safe(rfm["frequency"], labels=[1,2,3,4,5])
    rfm["m_score"] = qcut_safe(rfm["monetary"],  labels=[1,2,3,4,5])
    rfm["rfm_score"] = rfm["r_score"].astype(int) + rfm["f_score"].astype(int) + rfm["m_score"].astype(int)
    def segment(row):
        r,f,m = int(row["r_score"]),int(row["f_score"]),int(row["m_score"])
        if r>=4 and f>=4 and m>=4: return "🏆 Champions"
        if r>=3 and f>=3 and m>=3: return "💛 Loyal"
        if r>=4 and f<=2:          return "🆕 New Customers"
        if r<=2 and f>=3:          return "⚠ At Risk"
        if r<=2 and f<=2:          return "💤 Lost"
        return "🎯 Potential"
    rfm["segment"] = rfm.apply(segment, axis=1)
    return rfm.sort_values("rfm_score", ascending=False).reset_index(drop=True)