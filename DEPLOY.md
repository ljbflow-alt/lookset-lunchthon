# Lookset Vercel Deploy Guide

## Recommended

Deploy the entire `lookset-lunchthon` folder as a static project.

## Vercel Project Settings

```text
Framework Preset: Other
Root Directory: lookset-lunchthon
Build Command: empty
Output Directory: .
Install Command: empty
```

If you upload/import this folder as the project root directly, leave Root Directory as `.`.

## URLs After Deployment

```text
MVP: https://YOUR-PROJECT.vercel.app/
Presentation demo: https://YOUR-PROJECT.vercel.app/demo
Presentation deck: https://YOUR-PROJECT.vercel.app/presentation
```

The `.html` URLs also work:

```text
/demo.html
/presentation.html
```

## Submission Link To Use

Use the MVP root URL as the main Lunchthon submission link:

```text
https://YOUR-PROJECT.vercel.app/
```

Use the presentation demo only during your talk:

```text
https://YOUR-PROJECT.vercel.app/demo
```

## CLI Deploy, If Vercel CLI Is Installed

From inside the project folder:

```bash
cd /Users/joseph/Downloads/lookset-lunchthon
vercel
vercel --prod
```

When prompted:

```text
Set up and deploy? yes
Which scope? choose your account/team
Link to existing project? no
Project name? lookset-lunchthon
Directory? ./
Want to modify settings? yes
Build Command? leave empty
Output Directory? .
Development Command? leave empty
```

## Final Local Check

```bash
python3 -m http.server 4176
```

Then open:

```text
http://localhost:4176/
http://localhost:4176/demo.html
http://localhost:4176/presentation.html
```
