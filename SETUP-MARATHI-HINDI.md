# Portfolio कसा start करायचा — simple steps

## Step 1. ZIP extract कर आणि VS Code मध्ये main folder open कर.

## Step 2. Backend start कर
VS Code Terminal मध्ये:

```powershell
cd server
copy .env.example .env
notepad .env
```

`.env` मध्ये स्वतःचे private `ADMIN_PASSWORD` आणि `ADMIN_TOKEN` भर. Token 32 पेक्षा जास्त random characters चा ठेव. **इथे chat मध्ये password पाठवू नकोस.**

```powershell
npm install
npm run dev
```

## Step 3. Frontend start कर (दुसरे terminal)

```powershell
cd client
npm install
npm run dev
```

Website: `http://localhost:5173`
Admin: `http://localhost:5173/admin`
Backend: `http://localhost:5000/api/health`

## Step 4. Admin login
**Admin मध्ये email लागत नाही.** `server/.env` मधला `ADMIN_PASSWORD` वापर.

## Step 5. MongoDB fail झाल्यास
`DATA_MODE=auto` मुळे local JSON मध्ये data save होईल; demo चालवता येईल. खरा MongoDB connection हवा असेल तर MongoDB Server start कर किंवा Atlas URI वापर. MongoDB Compass installation alone पुरेसे नाही.

## Step 6. Gmail notifications
Gmail 2-Step Verification enable करून Google App Password generate कर. `.env` मध्ये `SMTP_USER`, `SMTP_PASS`, `CONTACT_TO` भर. App Password मध्ये spaces ठेवू नकोस. Backend restart कर आणि Admin → Send test email वापर.

## लक्षात ठेव
Website वर coding projects **नाहीत**, quiz **नाही**. Interactive Studio काढले आहे.  Frontend React `.jsx` मध्ये आणि backend Node/Express/MongoDB structure मध्ये आहे. Vite साठी छोटा `index.html` आवश्यक आहे — website त्यात लिहिलेली नाही.
