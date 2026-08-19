import os
from PIL import Image

src_img_path = r"C:\Users\VEDANT\.gemini\antigravity\brain\191cd523-46dc-4301-9e21-33670aeefd1e\.user_uploaded\media_1787172446551.jpg"
out_dir = r"C:\Users\VEDANT\.gemini\antigravity\scratch\assal-chahapremi\assets\menu"
os.makedirs(out_dir, exist_ok=True)

img = Image.open(src_img_path)
w, h = img.size

# Let's define the row slices:
# Total height = 724
# Row 1: y from 0 to 241
# Row 2: y from 241 to 482
# Row 3: y from 482 to 724

row_bounds = [
    (0, 241),
    (241, 482),
    (482, 724)
]

# Row 1 columns (6 items, width = 1024 / 6):
row1_cols = [
    (0, 171, "chaha"),
    (171, 341, "coffee"),
    (341, 512, "masala_doodh"),
    (512, 683, "black_tea"),
    (683, 853, "lemon_tea"),
    (853, 1024, "black_coffee"),
]

# Row 2 columns (6 items):
row2_cols = [
    (0, 171, "bun_maska"),
    (171, 341, "bun_jelly_maska"),
    (341, 512, "bun_choco_maska"),
    (512, 683, "bread_butter"),
    (683, 853, "bread_jam_butter"),
    (853, 1024, "bread_choco"),
]

# Row 3 columns (4 items, width = 1024 / 4 = 256):
row3_cols = [
    (0, 256, "aloo_sandwich"),
    (256, 512, "cream_roll"),
    (512, 768, "patties"),
    (768, 1024, "cold_coffee"),
]

# Extract and save full card images
for x1, x2, name in row1_cols:
    cropped = img.crop((x1, row_bounds[0][0], x2, row_bounds[0][1]))
    cropped.save(os.path.join(out_dir, f"{name}.jpg"), quality=95)
    print(f"Saved {name}.jpg ({cropped.size})")

for x1, x2, name in row2_cols:
    cropped = img.crop((x1, row_bounds[1][0], x2, row_bounds[1][1]))
    cropped.save(os.path.join(out_dir, f"{name}.jpg"), quality=95)
    print(f"Saved {name}.jpg ({cropped.size})")

for x1, x2, name in row3_cols:
    cropped = img.crop((x1, row_bounds[2][0], x2, row_bounds[2][1]))
    cropped.save(os.path.join(out_dir, f"{name}.jpg"), quality=95)
    print(f"Saved {name}.jpg ({cropped.size})")

print("All 16 menu images successfully extracted!")
