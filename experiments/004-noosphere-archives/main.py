from pathlib import Path
from PIL import Image, ImageDraw, ImageFont
import numpy as np

# --- Paths ---
BASE_DIR = Path(__file__).resolve().parent
INPUT_PATH = BASE_DIR / "input" / "battle_sister.png"
OUTPUT_DIR = BASE_DIR / "output"
OUTPUT_DIR.mkdir(exist_ok=True)


def main():
    print("=== The Noosphere Archives ===")
    print("Machine spirit awakened.")
    print(f"Looking for source image at: {INPUT_PATH}")

    if not INPUT_PATH.exists():
        print("Source image not found.")
        print("Please place your image here:")
        print(INPUT_PATH)
        return

    img = Image.open(INPUT_PATH).convert("RGB")
    print(f"Loaded image size: {img.size}")

    arr = np.array(img)
    print(f"Numpy array shape: {arr.shape}")

    gray = img.convert("L")
    gray_output = OUTPUT_DIR / "battle_sister_grayscale.png"
    gray.save(gray_output)

    print(f"Grayscale preview saved to: {gray_output}")

    # ASCII character palette
    chars = " .:-=+*#%@"

    # Resize the grayscale image
    small = gray.resize((160, 120))

    # Convert pixels into numbers
    pixels = np.array(small)

    # Convert brightness into characters
    ascii_art = "\n".join(
        "".join(chars[int(pixel) * (len(chars) - 1) // 255]
                for pixel in row)
        for row in pixels
    )

    # Save our ASCII artwork
    ascii_output = OUTPUT_DIR / "battle_sister_ascii.txt"
    ascii_output.write_text(ascii_art)

    print("ASCII transformation complete!")
    print(f"Saved to: {ascii_output}")
    
    # Coloured ASCII rendering (improved visibility version)
    columns = 224
    rows = 192

    cell_width = 8
    cell_height = 14

    # A richer character ramp for more detail
    chars = "01ABCDEF23456789"

    colour_pixels = np.array(img.resize((columns, rows)))
    brightness_pixels = np.array(gray.resize((columns, rows)))

    canvas = Image.new(
        "RGB",
        (columns * cell_width, rows * cell_height),
        "black"
    )

    draw = ImageDraw.Draw(canvas)

    font = ImageFont.truetype("/System/Library/Fonts/Menlo.ttc", 13, index=1)

    for y in range(rows):
        for x in range(columns):

            r, g, b = [int(c) for c in colour_pixels[y, x]]
            brightness = int(brightness_pixels[y, x])

            # Preserve the black background
            if max(r, g, b) < 15:
                continue

            # Reveal more shadow details
            norm = (brightness / 255.0) ** 0.30

            # Choose a varied glyph
            char = chars[(x * 7 + y * 13) % len(chars)]

            # Identify crimson areas
            is_red = r > g * 1.5 and r > b * 1.3

            if is_red:
                colour = (
                    int(70 + 185 * norm),
                    int(30 * norm),
                    int(50 * norm)
                )
            else:
                intensity = int(70 + 185 * norm)
                colour = (intensity, intensity, intensity)

            draw.text(
                (x * cell_width, y * cell_height),
                char,
                font=font,
                fill=colour
            )

    colour_output = OUTPUT_DIR / "battle_sister_colour_v5.png"
    canvas.save(colour_output)

    print("Improved coloured ASCII manifestation complete!")
    print(f"Saved to: {colour_output}")



if __name__ == "__main__":
    main()