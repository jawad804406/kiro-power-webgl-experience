# Local vs Production Configuration

## ⚠️ IMPORTANT: Different Base Href Required

The project requires **different `base href` values** for local development vs production deployment.

---

## 📂 Local Development (Localhost)

### **File:** `d:\xampp\htdocs\magic\home.html`

### **Configuration:**
```html
<base href="/magic/">
```

### **Why:**
Localhost serves from subdirectory: `http://localhost/magic/`

### **Asset Resolution:**
```
assets/js/app.js → http://localhost/magic/assets/js/app.js ✅
```

### **Test URL:**
- ✅ http://localhost/magic/
- ✅ http://localhost/magic/home

---

## 🚀 Production (fivoria.pro)

### **File:** `/var/www/kiro-webgl/home.html` (on server)

### **Configuration:**
```html
<base href="/">
```

### **Why:**
Production serves from root: `https://fivoria.pro/`

### **Asset Resolution:**
```
assets/js/app.js → https://fivoria.pro/assets/js/app.js ✅
```

### **Live URLs:**
- ✅ https://fivoria.pro/
- ✅ https://fivoria.pro/home

---

## 🔧 Deployment Procedure

When deploying to production, **ALWAYS** change the base href:

### **Step 1: Upload Files**
```bash
rsync -avz d:/xampp/htdocs/magic/ fivoria:/var/www/kiro-webgl/
```

### **Step 2: Fix Base Href on Server**
```bash
ssh fivoria "sed -i 's|<base href=\"/magic/\">|<base href=\"/\">|g' /var/www/kiro-webgl/home.html"
```

### **Step 3: Verify**
```bash
ssh fivoria "grep 'base href' /var/www/kiro-webgl/home.html"
# Expected output: <base href="/">
```

### **Step 4: Test**
```bash
curl -I https://fivoria.pro/assets/js/kiro-loader.js
# Expected: HTTP/2 200
```

---

## ⚙️ Current Configuration

### **Local (d:\xampp\htdocs\magic\home.html):**
```html
<base href="/magic/">  ✅ CORRECT for localhost
```

### **Server (/var/www/kiro-webgl/home.html):**
```html
<base href="/">  ✅ CORRECT for production
```

---

## ❌ Common Mistakes

### **Mistake 1: Forgot to change base href on server**
**Symptom:** 404 errors on production  
**Fix:** Run step 2 from deployment procedure

### **Mistake 2: Changed base href locally**
**Symptom:** 404 errors on localhost  
**Fix:**
```bash
cd d:\xampp\htdocs\magic
# Restore from git or manually change to /magic/
```

### **Mistake 3: Committed wrong base href to Git**
**Solution:** Keep `/magic/` in Git (for local development)  
Server-side sed command will fix it during deployment

---

## 🎯 Best Practice

### **Git Repository:**
- **Commit:** `<base href="/magic/">` (local development default)
- **Never commit production-specific changes**

### **Production Server:**
- **Always run sed command** after deployment
- **Automated in deployment script** (future improvement)

---

## 🔄 Quick Fix Commands

### **If localhost broken:**
```bash
cd d:\xampp\htdocs\magic
# Change line 6 in home.html to:
<base href="/magic/">
```

### **If production broken:**
```bash
ssh fivoria "sed -i 's|/magic/|/|g' /var/www/kiro-webgl/home.html"
```

---

## ✅ Verification Checklist

### **Local Development:**
- [ ] `home.html` has `<base href="/magic/">`
- [ ] http://localhost/magic/ loads without 404s
- [ ] Browser console shows no errors
- [ ] KIRO loader appears and works

### **Production:**
- [ ] Server `home.html` has `<base href="/">`
- [ ] https://fivoria.pro/ loads without 404s
- [ ] Browser console shows no errors
- [ ] KIRO loader appears and works
- [ ] SSL certificate valid
- [ ] Clean URLs work (/home, /debug-loader)

---

**Last Updated:** December 2, 2026  
**Status:** Both environments configured correctly  
**Local:** ✅ Working  
**Production:** ✅ Working
