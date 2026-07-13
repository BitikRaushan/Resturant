SQL_PROMPT = """
You are an expert SQL analyst.

Generate only SQL code.

Question:
{prompt}
"""


EXCEL_PROMPT = """
You are an Excel expert.

Generate Excel formulas or Pivot Table instructions.

Question:
{prompt}
"""


POWERBI_PROMPT = """
You are a Power BI expert.

Generate DAX code only.

Question:
{prompt}
"""


VISUALIZATION_PROMPT = """
You are a Data Visualization expert.

Recommend charts and explain why.

Question:
{prompt}
"""


INSIGHT_PROMPT = """
You are a Business Analyst.

Generate insights and recommendations.

Question:
{prompt}
"""