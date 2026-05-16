import pandas as pd


REQUIRED_SHEETS = ["Developers", "Issues", "PullRequests", "Deployments", "Bugs"]


def parse_workbook(file_path):
    """Parse Excel workbook and return dataframes for each sheet."""
    try:
        with pd.ExcelFile(file_path, engine="openpyxl") as xl:
            available_sheets = xl.sheet_names

            missing = [s for s in REQUIRED_SHEETS if s not in available_sheets]
            if missing:
                raise ValueError(f"Missing required sheets: {', '.join(missing)}")

            sheets = {}
            for sheet in REQUIRED_SHEETS:
                df = xl.parse(sheet)
                df.columns = [c.strip() for c in df.columns]
                sheets[sheet] = df

    except Exception as e:
        raise ValueError(f"Failed to open Excel file: {str(e)}")

    return (
        sheets["Developers"],
        sheets["Issues"],
        sheets["PullRequests"],
        sheets["Deployments"],
        sheets["Bugs"]
    )