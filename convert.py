import os
from PIL import Image

# images klasöründeki dosyaları alıp aynı yere .webp olarak kaydeder
FOLDER = "images"

for filename in os.listdir(FOLDER):
    if filename.lower().endswith(".png"):
        input_path = os.path.join(FOLDER, filename)
        
        # Dosya adını koruyup uzantısını .webp yapıyoruz
        name_no_ext = os.path.splitext(filename)[0]
        output_path = os.path.join(FOLDER, f"{name_no_ext}.webp")

        try:
            with Image.open(input_path) as img:
                # Görsel genişliği 800px'den büyükse orantılı küçült (bellek tasarrufu için)
                if img.width > 800:
                    new_height = int(img.height * (800 / img.width))
                    img = img.resize((800, new_height), Image.Resampling.LANCZOS)

                # WebP olarak kaydet
                img.save(output_path, "WEBP", quality=80, optimize=True)
                print(f"✓ Başarılı: {filename} -> {name_no_ext}.webp")
        except Exception as e:
            print(f"✗ Hata ({filename}): {e}")

print("\nİşlem tamamlandı! Tüm görseller WebP formatına çevrildi.")