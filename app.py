from pathlib import Path

import streamlit as st

st.set_page_config(page_title="Planejador Financeiro", layout="wide")

html = Path(__file__).with_name("index.html").read_text(encoding="utf-8")

# height="content" ajusta a altura à página e evita barra de rolagem dupla
st.iframe(html, height="content", alt="Planejador Financeiro")
