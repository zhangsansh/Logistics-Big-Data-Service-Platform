import csv
import random
import json
import sys
from PyQt5.QtWidgets import QApplication, QWidget, QVBoxLayout, QPushButton, QFileDialog, QTextEdit

# 葡萄相关的颜色列表
grape_colors = ["#800080", "#9400D3", "#9932CC", "#BA55D3", "#DA70D6"]


def generate_grape_color():
    # 从葡萄相关颜色列表中随机选择一个颜色
    return random.choice(grape_colors)


def generate_data_from_csv(csv_file_path):
    data = []
    with open(csv_file_path, 'r', encoding='utf-8') as csvfile:
        reader = csv.DictReader(csvfile)
        for row in reader:
            item = {
                "value": float(row["GDP"]),
                "name": row["城市"],
                "itemStyle": {
                    "normal": {
                        # 调用函数生成葡萄相关颜色
                        "color": generate_grape_color()
                    }
                }
            }
            # 对于有额外 label 和 labelLine 且值为 False 的项，可以根据具体规则添加
            if row["城市"] in ["许昌", "漯河", "三门峡", "南阳", "商丘", "信阳", "周口", "驻马店", "济源"]:
                item["label"] = {
                    "show": False
                }
                item["labelLine"] = {
                    "show": False
                }
            data.append(item)
    # 添加最后几个 value 为 0，name 为空的项
    for _ in range(3):
        empty_item = {
            "value": 0,
            "name": "",
            "itemStyle": {
                "normal": {
                    "color": "transparent"
                }
            },
            "label": {
                "show": False
            },
            "labelLine": {
                "show": False
            }
        }
        data.append(empty_item)
    return data


class CSVToJSONApp(QWidget):
    def __init__(self):
        super().__init__()
        self.initUI()

    def initUI(self):
        layout = QVBoxLayout()

        self.select_button = QPushButton('选择 CSV 文件', self)
        self.select_button.clicked.connect(self.select_file)
        layout.addWidget(self.select_button)

        self.output_text = QTextEdit(self)
        self.output_text.setReadOnly(True)
        layout.addWidget(self.output_text)

        self.setLayout(layout)
        self.setWindowTitle('CSV 转 JSON')
        self.setGeometry(300, 300, 600, 400)
        self.show()

    def select_file(self):
        file_dialog = QFileDialog()
        csv_file_path, _ = file_dialog.getOpenFileName(self, '选择 CSV 文件', '', 'CSV 文件 (*.csv)')
        if csv_file_path:
            try:
                result = generate_data_from_csv(csv_file_path)
                # 将结果保存为 JSON 文件
                json_file_path = '../data/data.json'
                with open(json_file_path, 'w', encoding='utf-8') as jsonfile:
                    json.dump(result, jsonfile, ensure_ascii=False, indent=4)
                self.output_text.setPlainText(
                    f"数据已成功保存为 {json_file_path} 文件。\n\nJSON 内容如下：\n{json.dumps(result, ensure_ascii=False, indent=4)}")
            except Exception as e:
                self.output_text.setPlainText(f"发生错误: {str(e)}")


if __name__ == "__main__":
    app = QApplication(sys.argv)
    ex = CSVToJSONApp()
    sys.exit(app.exec_())
