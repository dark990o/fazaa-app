import streamlit as st
import sqlite3
import pandas as pd
from datetime import datetime

# إعدادات الصفحة
st.set_page_config(
    page_title="تطبيق فزعة",
    page_icon="🤝",
    layout="wide",
    initial_sidebar_state="expanded"
)

# تعديل اتجاه الصفحة لتدعم اللغة العربية (RTL)
st.markdown("""
    <style>
    .reportview-container {
        direction: RTL;
        text-align: right;
    }
    .stMarkdown, .stDataFrame, .stButton, .stTextInput, .stTextArea, .stSelectbox {
        direction: RTL;
        text-align: right;
    }
    div.stButton > button:first-child {
        background-color: #2E7D32;
        color: white;
    }
    </style>
    """, unsafe_allow_html=True)

# --- إنشاء والاتصال بقاعدة البيانات ---
def init_db():
    conn = sqlite3.connect('fazaa.db')
    c = conn.cursor()
    c.execute('''
        CREATE TABLE IF NOT EXISTS requests (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            title TEXT NOT NULL,
            category TEXT NOT NULL,
            location TEXT NOT NULL,
            description TEXT,
            status TEXT DEFAULT 'معلق',
            created_at TEXT
        )
    ''')
    conn.commit()
    conn.close()

init_db()

# --- دالات التعامل مع قاعدة البيانات ---
def add_request(title, category, location, description):
    conn = sqlite3.connect('fazaa.db')
    c = conn.cursor()
    now = datetime.now().strftime("%Y-%m-%d %H:%M")
    c.execute('''
        INSERT INTO requests (title, category, location, description, created_at)
        VALUES (?, ?, ?, ?, ?)
    ''', (title, category, location, description, now))
    conn.commit()
    conn.close()

def get_all_requests():
    conn = sqlite3.connect('fazaa.db')
    df = pd.read_sql_query("SELECT * FROM requests ORDER BY id DESC", conn)
    conn.close()
    return df

def update_status(req_id, new_status):
    conn = sqlite3.connect('fazaa.db')
    c = conn.cursor()
    c.execute("UPDATE requests SET status = ? WHERE id = ?", (new_status, req_id))
    conn.commit()
    conn.close()

# --- واجهة المستخدم ---

st.title("🤝 تطبيق فزعة - لأعمال الخير والمساعدة")
st.write("منصة تجمع بين من يحتاج إلى مساعدة (طلب فزعة) ومن يستطيع تقديمها (راعي فزعة).")
st.markdown("---")

# القائمة الجانبية للتنقل
menu = ["الرئيسية وإحصائيات", "اطلب فزعة (محتاج مساعدة)", "افزع لشخص (تقديم مساعدة)"]
choice = st.sidebar.selectbox("تنقل في التطبيق", menu)

# --- القسم الأول: الرئيسية والإحصائيات ---
if choice == "الرئيسية وإحصائيات":
    st.header("📊 حالة الفزعات الحالية")
    
    df = get_all_requests()
    
    if not df.empty:
        # إحصائيات سريعة
        col1, col2, col3 = st.columns(3)
        with col1:
            st.metric("إجمالي الطلبات", len(df))
        with col2:
            st.metric("طلبات معلقة ⏳", len(df[df['status'] == 'معلق']))
        with col3:
            st.metric("فزعات مكتملة ✅", len(df[df['status'] == 'مكتملة']))
        
        st.markdown("### جدول الطلبات الأخيرة")
        st.dataframe(df[['id', 'title', 'category', 'location', 'status', 'created_at']], use_container_width=True)
    else:
        st.info("لا توجد طلبات فزعة حالياً. كن أول من يطلب أو يشارك!")

# --- القسم الثاني: طلب فزعة ---
elif choice == "اطلب فزعة (محتاج مساعدة)":
    st.header("📝 سجل طلب فزعة جديد")
    st.write("أدخل تفاصيل المساعدة التي تحتاجها ليراها المتطوعون.")
    
    with st.form(key='fazaa_form', clear_on_submit=True):
        title = st.text_input("عنوان الفزعة (مثال: تعطل سيارة، توصيل دواء)")
        category = st.selectbox("تصنيف الفزعة", ["ميكانيك / سيارات", "صحي / دواء", "توصيل / نقل", "مساعدة منزلية", "أخرى"])
        location = st.text_input("الموقع / الحي")
        description = st.text_area("تفاصيل أخرى أو طرق التواصل")
        
        submit_button = st.form_submit_button(label="إرسال طلب الفزعة")
        
        if submit_button:
            if title and location:
                add_request(title, category, location, description)
                st.success(f" تم تسجيل طلبك بنجاح: ({title}). جاري إتاحته للنشامى!")
            else:
                st.error("الرجاء ملء الحقول الأساسية (العنوان والموقع).")

# --- القسم الثالث: تقديم مساعدة ---
elif choice == "افزع لشخص (تقديم مساعدة)":
    st.header("💪 النشامى - تقديم المساعدة")
    st.write("اختر طلباً لتفزع لصاحبه وتغير حالته.")
    
    df = get_all_requests()
    pending_df = df[df['status'] != 'مكتملة']
    
    if not pending_df.empty:
        for index, row in pending_df.iterrows():
            with st.expander(f"📍 {row['title']} | التصنيف: {row['category']} ({row['status']})"):
                st.write(f"**الموقع:** {row['location']}")
                st.write(f"**التفاصيل:** {row['description']}")
                st.write(f"**التاريخ:** {row['created_at']}")
                
                # أزرار لتحديث الحالة
                col_btn1, col_btn2 = st.columns(2)
                with col_btn1:
                    if st.button(f"أنا لها (جاري التنفيذ) # {row['id']}", key=f"run_{row['id']}"):
                        update_status(row['id'], "جاري التنفيذ")
                        st.experimental_rerun()
                with col_btn2:
                    if st.button(f"تمت الفزعة بنجاح ✅ # {row['id']}", key=f"done_{row['id']}"):
                        update_status(row['id'], "مكتملة")
                        st.experimental_rerun()
    else:
        st.success("الحمد لله! لا توجد طلبات معلقة حالياً، كل الفزعات مكتملة.")