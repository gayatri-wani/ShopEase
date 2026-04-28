import mysql.connector
import pandas as pd
import json

DB_CONFIG = {
    "host":     "localhost",
    "port":     3306,
    "user":     "root",
    "password": "root",        # ← UPDATE THIS
    "database": "shopease_db"
}

def get_connection():
    return mysql.connector.connect(**DB_CONFIG)

def run_query(sql):
    try:
        conn = get_connection()
        df   = pd.read_sql(sql, conn)
        conn.close()
        return df
    except Exception as e:
        return pd.DataFrame({"error": [str(e)]})

def fetch_orders():
    return run_query("SELECT * FROM orders ORDER BY ordered_at DESC")

def fetch_products():
    return run_query("SELECT * FROM products")

def fetch_users():
    return run_query("SELECT id, username, email, role, status, joined_date FROM users")

def explode_items(orders, products):
    rows = []

    
    prod_cat_by_id   = {}
    prod_cat_by_name = {}
    if not products.empty:
        for _, row in products.iterrows():
            prod_cat_by_id[str(row["id"])]             = row["category"]
            prod_cat_by_name[str(row["name"]).lower()] = row["category"]

    
    def guess_cat(name):
        n = name.lower()
        if any(k in n for k in ["shoe","heel","sandal","boot","croc","sneaker","slipper"]): return "Footwear"
        if any(k in n for k in ["watch","purse","earring","necklace","chain","sunglass","bag"]): return "Accessories"
        if any(k in n for k in ["kid","baby","fairy","woolen cap","boy suit","girl"]): return "Kids"
        if any(k in n for k in ["sherwani","men","formal suit","track pant","formal pant"]): return "Men's Clothing"
        if any(k in n for k in ["saree","kurta","frock","skirt","gown","dress","tshirt","t-shirt",
                                  "jeans","top","trouser","sweater","poncho","pullover","tee",
                                  "shirt","jacket","cordset","bodycon","ethnic","party"]): return "Women's Clothing"
        return "Women's Clothing"  

    for _, o in orders.iterrows():
        try:
            items = json.loads(o.get("items", "[]") or "[]")
            for item in items:
                pid   = str(item.get("id", ""))
                pname = str(item.get("name", ""))
                cat   = (prod_cat_by_id.get(pid) or
                         prod_cat_by_name.get(pname.lower()) or
                         guess_cat(pname))
                rows.append({
                    "order_id":     o.get("order_id", ""),
                    "city":         (o.get("city")  or "Unknown").strip().title(),
                    "state":        (o.get("state") or "Unknown").strip().title(),
                    "payment":      o.get("payment_method", "unknown"),
                    "ordered_at":   o.get("ordered_at"),
                    "order_total":  float(o.get("total_amount") or 0),
                    "product_id":   pid,
                    "product_name": pname,
                    "price":        float(item.get("price", 0)),
                    "qty":          int(item.get("qty", 1)),
                    "line_revenue": float(item.get("price", 0)) * int(item.get("qty", 1)),
                    "category":     cat,
                })
        except Exception:
            pass

    if not rows:
        return pd.DataFrame(columns=[
            "order_id","city","state","payment","ordered_at","order_total",
            "product_id","product_name","price","qty","line_revenue","category"
        ])
    df = pd.DataFrame(rows)
    df["ordered_at"] = pd.to_datetime(df["ordered_at"], errors="coerce")
    return df
