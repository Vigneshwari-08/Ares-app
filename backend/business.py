import os

BASE_DIR = os.path.dirname(os.path.abspath(__file__))

def get_data():
    file_path = os.path.join(BASE_DIR, "names.txt")
    with open(file_path) as f:
        names = f.read().splitlines()
    return names
