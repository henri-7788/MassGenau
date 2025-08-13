# 🚀 Deployment Guide - markdown2pdf.io

## Vercel Deployment (Empfohlen)

### 1. Automatischer Deploy
1. Repository auf GitHub pushen
2. [Vercel Dashboard](https://vercel.com/dashboard) öffnen
3. "New Project" → Repository importieren
4. Alle Einstellungen sind bereits konfiguriert ✅
5. Deploy klicken - Fertig! 🎉

### 2. Environment Variables (Optional)
```bash
# Für Analytics (optional)
GA_MEASUREMENT_ID=G-XXXXXXXXXX
```

### 3. Domain Setup
1. Domain in Vercel hinzufügen
2. DNS-Einstellungen anpassen:
   ```
   CNAME: markdown2pdf.io → cname.vercel-dns.com
   ```

## Andere Deployment-Optionen

### Netlify
```bash
# Build Command
npm run build

# Publish Directory
.next

# Environment Variables
NODE_VERSION=18
```

### Docker
```dockerfile
FROM node:18-alpine

WORKDIR /app
COPY package*.json ./
RUN npm install

COPY . .
RUN npm run build

EXPOSE 3000
CMD ["npm", "start"]
```

### Static Export
```bash
# Für statische Hosting-Provider
npm run build
npm run export
# Upload den /out Ordner
```

## Performance Monitoring

### Lighthouse CI
```yaml
# .github/workflows/lighthouse.yml
name: Lighthouse CI
on: [push]
jobs:
  lighthouse:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: treosh/lighthouse-ci-action@v9
        with:
          configPath: './lighthouserc.json'
```

### Core Web Vitals
- Real User Monitoring über Google Analytics
- Lighthouse CI in GitHub Actions
- Vercel Analytics für Performance-Insights

## Pre-Deployment Checklist

### ✅ Performance
- [ ] `npm run lighthouse` Score >95
- [ ] Bundle size `npm run analyze` <500KB
- [ ] Images optimiert und komprimiert

### ✅ SEO
- [ ] Meta-Tags auf allen Seiten
- [ ] Sitemap.xml generiert
- [ ] Robots.txt konfiguriert
- [ ] Schema.org Markup implementiert

### ✅ Security
- [ ] HTTPS aktiviert
- [ ] CSP Headers gesetzt
- [ ] XSS Protection aktiv
- [ ] Sensitive Daten entfernt

### ✅ Funktionalität
- [ ] PDF-Generierung funktioniert
- [ ] Alle Templates funktionieren
- [ ] Mobile responsive
- [ ] Cross-browser getestet

### ✅ Legal
- [ ] Datenschutzerklärung
- [ ] Impressum
- [ ] Cookie-Hinweis (falls nötig)
- [ ] GDPR-Compliance

## Monitoring & Analytics

### Google Analytics 4
```javascript
// In _document.js bereits implementiert
gtag('config', 'GA_MEASUREMENT_ID');
```

### Error Monitoring
```bash
# Sentry (optional)
npm install @sentry/nextjs
```

### Uptime Monitoring
- UptimeRobot für 24/7 Monitoring
- StatusPage für Status-Updates
- Pingdom für Performance-Tracking

## Domain & DNS

### DNS-Einstellungen für markdown2pdf.io
```
A     @     76.76.21.21
CNAME www   markdown2pdf.io
TXT   @     "v=spf1 include:spf.vercel.com ~all"
```

### SSL/TLS
- Automatisches SSL über Vercel/Netlify
- Let's Encrypt Zertifikate
- HTTP → HTTPS Redirect

## Backup & Recovery

### Datenbackup
- Git Repository als Backup
- Vercel automatische Backups
- Regelmäßige Export-Tests

### Rollback-Strategie
1. Vercel: Automatischer Rollback per Click
2. Git: `git revert` für Code-Rollback  
3. DNS: Backup-Domain vorbereitet

## Launch Strategie

### Pre-Launch (1 Woche vorher)
1. Domain registrieren und DNS konfigurieren
2. SSL-Zertifikate aktivieren
3. Analytics und Monitoring einrichten
4. Beta-Tests mit ausgewählten Nutzern

### Launch Day
1. Final build deployen
2. DNS aktivieren
3. Social Media Posts
4. Product Hunt Submission
5. Dev Community Posts

### Post-Launch (1 Woche nach)
1. Performance Monitoring
2. User Feedback sammeln
3. Bug Reports bearbeiten
4. SEO-Performance tracken

## Kosten-Optimierung

### Vercel Free Tier
- 100GB Bandwidth
- Unlimited Personal Projects
- Automatic HTTPS
- Edge Network

### Upgrades bei Bedarf
- Vercel Pro: $20/Monat für Teams
- Custom Domain: Kostenlos bei Vercel
- CDN: Automatisch bei Vercel included

---

**🚀 Ready to Launch!** Die App ist vollständig deployment-ready und kann sofort live gehen.