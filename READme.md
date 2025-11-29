 # Flyover Travel Agency Website - README

## 📋 Project Overview
This is a premium travel agency website built with HTML, CSS, and JavaScript. The website is fully responsive and features modern animations, interactive elements, and a professional design.

---

## 📁 File Structure

```
flyover-travel-website/
│
├── index.html          (Main HTML file - contains all code)
├── logo.png            (Company logo - PNG format)
├── README.md           (This file)
│
└── images/
    ├── hero-bg.webp
    ├── bali.webp
    ├── paris.webp
    ├── tokyo.webp
    ├── santorini.webp
    ├── dubai.webp
    ├── newyork.webp
    ├── traveltips.webp
    ├── wowlocations.webp
    ├── cuisine.webp
    ├── adventure.webp
    ├── culture.webp
    ├── relax.webp
    ├── carousel1.webp
    ├── carousel2.webp
    ├── carousel3.webp
    ├── services-bg.webp
    ├── hotel1.webp
    ├── hotel2.webp
    ├── hotel3.webp
    ├── hotel4.webp
    ├── hotel5.webp
    ├── hotel6.webp
    ├── hotel7.webp
    ├── hotel8.webp
    ├── hotel9.webp
    ├── hotel10.webp
    ├── hotel11.webp
    ├── hotel12.webp
    ├── about-bg.webp
    └── contact-bg.webp
```

---

## 🖼️ Image Requirements & Specifications

### **Logo Image**
- **Filename:** `logo.png`
- **Format:** PNG (with transparent background recommended)
- **Dimensions:** 200px × 100px (or maintain aspect ratio)
- **Max File Size:** 50KB
- **Location:** Root directory (same folder as index.html)
- **Notes:** Should have good contrast against dark background

---

### **Hero Section Images**

#### **Main Hero Background**
- **Filename:** `hero-bg.webp`
- **Format:** WebP
- **Dimensions:** 1920px × 1080px (Full HD)
- **Aspect Ratio:** 16:9
- **Max File Size:** 500KB
- **Location:** Same directory as index.html or `/images/` folder
- **Content:** Stunning travel destination, mountain/beach landscape
- **Notes:** Will have dark gradient overlay applied

---

### **Destination Cards (Marquee Section)**
These are 6 square cards that scroll horizontally:

- **Filenames:** 
  - `bali.webp` - Tropical beach/temple scene
  - `paris.webp` - Eiffel Tower/Parisian streets
  - `tokyo.webp` - Japanese cityscape/temples
  - `santorini.webp` - White buildings with blue domes
  - `dubai.webp` - Modern skyline/desert
  - `newyork.webp` - Manhattan skyline/Times Square

- **Format:** WebP
- **Dimensions:** 800px × 800px (Square)
- **Aspect Ratio:** 1:1
- **Max File Size:** 300KB each
- **Location:** Same directory as index.html or `/images/` folder
- **Notes:** Should be vibrant, high-quality destination photos

---

### **Collage Section Images**
These are 6 cards in a grid layout:

- **Filenames:**
  - `traveltips.webp` - Travel gear/suitcase/passport
  - `wowlocations.webp` - Breathtaking landscape
  - `cuisine.webp` - Local food/dining experience
  - `adventure.webp` - Adventure sports/activities
  - `culture.webp` - Cultural sites/heritage
  - `relax.webp` - Spa/beach relaxation

- **Format:** WebP
- **Dimensions:** 1000px × 800px
- **Aspect Ratio:** 5:4
- **Max File Size:** 400KB each
- **Location:** Same directory as index.html or `/images/` folder
- **Notes:** Should be engaging and represent each category well

---

### **Bookings Page - Carousel Images**
These images rotate automatically:

- **Filenames:**
  - `carousel1.webp` - Beautiful destination 1
  - `carousel2.webp` - Beautiful destination 2
  - `carousel3.webp` - Beautiful destination 3

- **Format:** WebP
- **Dimensions:** 1920px × 1080px
- **Aspect Ratio:** 16:9
- **Max File Size:** 500KB each
- **Location:** Same directory as index.html or `/images/` folder
- **Notes:** Should be high-impact, inspiring travel destinations

---

### **Services Page - Hero Background**
- **Filename:** `services-bg.webp`
- **Format:** WebP
- **Dimensions:** 1920px × 1080px
- **Aspect Ratio:** 16:9
- **Max File Size:** 500KB
- **Location:** Same directory as index.html or `/images/` folder
- **Content:** Travel-related imagery (airports, hotels, services)

---

### **Hotel Images (Services Page)**
These are hotel cards displayed in a grid:

- **Filenames:** `hotel1.webp` through `hotel12.webp`
- **Format:** WebP
- **Dimensions:** 800px × 600px
- **Aspect Ratio:** 4:3
- **Max File Size:** 300KB each
- **Location:** Same directory as index.html or `/images/` folder
- **Content Suggestions:**
  - hotel1.webp - Luxury beach resort (Bali)
  - hotel2.webp - Modern city hotel (Tokyo)
  - hotel3.webp - Boutique hotel (Paris)
  - hotel4.webp - Cliffside hotel (Santorini)
  - hotel5.webp - Marina resort (Dubai)
  - hotel6.webp - Urban luxury (New York)
  - hotel7.webp - Water villas (Maldives)
  - hotel8.webp - Historic palace (London)
  - hotel9.webp - Sky hotel (Singapore)
  - hotel10.webp - Beach club (Barcelona)
  - hotel11.webp - Harbor view (Sydney)
  - hotel12.webp - Heritage hotel (Rome)

---

### **About Page - Hero Background**
- **Filename:** `about-bg.webp`
- **Format:** WebP
- **Dimensions:** 1920px × 1080px
- **Aspect Ratio:** 16:9
- **Max File Size:** 500KB
- **Location:** Same directory as index.html or `/images/` folder
- **Content:** Team/office/travel agency theme

---

### **Contact Page - Hero Background**
- **Filename:** `contact-bg.webp`
- **Format:** WebP
- **Dimensions:** 1920px × 1080px
- **Aspect Ratio:** 16:9
- **Max File Size:** 500KB
- **Location:** Same directory as index.html or `/images/` folder
- **Content:** Communication/customer service theme

---

## 📦 Image Preparation Guide

### **Converting Images to WebP Format**

#### **Option 1: Online Converters**
- Visit: https://convertio.co/jpg-webp/
- Upload your image
- Download as .webp

#### **Option 2: Using Photoshop**
- Open image in Photoshop
- File > Export > Save for Web
- Select WebP format
- Adjust quality (70-80% recommended)

#### **Option 3: Using Command Line (ImageMagick)**
```bash
convert input.jpg -quality 80 output.webp
```

#### **Option 4: Online Bulk Converter**
- Visit: https://squoosh.app/
- Drag and drop images
- Select WebP format
- Download compressed images

---

## 🎨 Image Quality Guidelines

### **For Best Results:**

1. **Resolution:**
   - Use high-resolution source images
   - Minimum 72 DPI for web
   - Ensure images are sharp and in focus

2. **Color:**
   - Use vibrant, saturated colors
   - Ensure good contrast
   - Avoid overly dark images (gradient will darken them)

3. **Composition:**
   - Center important elements
   - Leave space for text overlays
   - Avoid cluttered backgrounds

4. **File Size Optimization:**
   - Compress images without losing quality
   - Target 70-85% quality for WebP
   - Keep file sizes within recommended limits

---

## 📂 Two Setup Options

### **Option A: Flat Structure (Recommended for Simplicity)**
Place all images in the same directory as `index.html`:

```
flyover-travel-website/
├── index.html
├── logo.png
├── hero-bg.webp
├── bali.webp
├── paris.webp
└── ... (all other images)
```

**No code changes needed!** The website is configured for this structure.

---

### **Option B: Organized Structure (Recommended for Large Projects)**
Create an `/images/` folder:

```
flyover-travel-website/
├── index.html
├── logo.png
└── images/
    ├── hero-bg.webp
    ├── bali.webp
    └── ... (all other images)
```

**If using this structure, update the HTML:**

Find all image `src` attributes and add `images/` prefix:
- Change: `src="hero-bg.webp"`
- To: `src="images/hero-bg.webp"`

**Quick Find & Replace:**
- Find: `src="`
- Replace: `src="images/`
- (Do this for all images except `logo.png`)

---

## 🚀 Installation & Setup

### **Step 1: Download Files**
- Save the `index.html` file to your computer

### **Step 2: Prepare Images**
- Collect/download high-quality travel images
- Rename them according to the specifications above
- Convert to WebP format (if not already)
- Resize to recommended dimensions

### **Step 3: Organize Files**
- Place images in the same folder as `index.html` OR
- Create `/images/` folder and update paths in HTML

### **Step 4: Add Logo**
- Save your logo as `logo.png`
- Place in the root directory

### **Step 5: Test Locally**
- Double-click `index.html` to open in browser
- Navigate through all pages
- Check if all images load correctly
- Test responsive design (resize browser window)

### **Step 6: Deploy**
- Upload all files to your web hosting service
- Ensure directory structure is maintained
- Test live website on multiple devices

---

## 🔧 Troubleshooting

### **Images Not Loading?**
1. Check filename spelling (case-sensitive!)
2. Ensure files are in correct location
3. Verify file format is `.webp` not `.jpg` or `.png`
4. Check browser console for errors (F12)

### **Images Look Stretched?**
1. Verify aspect ratios match specifications
2. Re-export images at recommended dimensions

### **Large File Sizes?**
1. Compress images using online tools
2. Reduce quality to 75-80%
3. Resize to exact dimensions needed

### **Blurry Images?**
1. Use higher resolution source images
2. Don't upscale small images
3. Export at recommended dimensions

---

## 📱 Responsive Breakpoints

The website automatically adapts to:
- **Desktop:** 1200px and above
- **Tablet:** 768px - 1199px
- **Mobile:** Below 768px

Images will scale proportionally on all devices.

---

## 🎯 Quick Checklist

Before going live, ensure:
- [ ] All 30 images are saved in `.webp` format
- [ ] Logo is saved as `logo.png`
- [ ] All filenames match exactly (case-sensitive)
- [ ] Images are optimized for web (under max file size)
- [ ] Images are placed in correct directory
- [ ] Website tested in multiple browsers
- [ ] Responsive design tested on mobile
- [ ] All links and buttons work correctly
- [ ] Loading animation displays properly

---

## 💡 Image Source Recommendations

### **Free Stock Photo Websites:**
- **Unsplash:** https://unsplash.com/
- **Pexels:** https://www.pexels.com/
- **Pixabay:** https://pixabay.com/
- **Freepik:** https://www.freepik.com/

### **Search Keywords:**
- "luxury travel destination"
- "tropical beach resort"
- "city skyline travel"
- "hotel luxury interior"
- "adventure travel"
- "cultural heritage sites"

---

## 📞 Support

For questions or issues:
1. Check this README thoroughly
2. Verify all specifications are met
3. Test in different browsers
4. Check browser console for errors

---

## 📄 License

This project is provided as-is for educational and commercial use.

---

**Last Updated:** November 2025  
**Version:** 1.0  
**Developer:** Web Development Team