import streamlit as st
from pathlib import Path

st.set_page_config(
    page_title="Planejador Financeiro",
    layout="wide"
)

html = Path(__file__).with_name("index.html").read_text(
    encoding="utf-8"
)

st.iframe(html, height=1800)
