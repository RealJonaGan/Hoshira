# Moving hoshira.nl to Cloudflare

You do these steps once. Your current website and email keep working until step 5.
Button names can differ a little, and Strato shows them in Dutch.

**The most important check is in step 4:** your email (info@hoshira.nl) runs through
the same domain settings. Copy the email records exactly, or mail stops arriving.

## 1. Put the new code on GitHub

1. **Do this first:** on GitHub, open the repository > **Actions** > **Deploy website** >
   the **...** button > **Disable workflow**. Otherwise the new code replaces your current
   website too early, and its contact form stops working.
2. In `src/content.js` and `src/aboutCompany.js`, fill in what is still `null`. It must be done before step 7.
3. In Terminal:

   ```bash
   cd ~/Documents/Hoshira
   npm install
   npm run build
   git add .gitignore README.md docs package.json package-lock.json src worker wrangler.jsonc
   git commit -m "Shop, cart, legal pages and Cloudflare"
   git push
   ```

4. Merge `Hoshira_Dev` into `main` on GitHub.

Your current website stays as it is.

## 2. Create the website on Cloudflare

1. Make a free account on [cloudflare.com](https://dash.cloudflare.com/sign-up).
2. Go to **Workers & Pages** > **Create application** > **GitHub** and choose `Hoshira`.
3. Fill in:
   - Name: `hoshira` (must be exactly this)
   - Production branch: `main`
   - Build command: `npm run build`
   - Deploy command: `npx wrangler deploy`
4. Choose **Save and Deploy**. You get a test address that ends in `workers.dev`.

Look around on that address. The forms still give an error; that is right for now.

## 3. Write down your current Strato settings

In Strato, open the domain settings of hoshira.nl and go to **DNS**. Take a screenshot
of every record: A, AAAA, CNAME, MX, TXT, SPF and DKIM.

## 4. Add the domain to Cloudflare

1. In Cloudflare: **Domains** > **Onboard a domain** > `hoshira.nl` > the **Free** plan.
2. Cloudflare looks up your records but can miss some. Compare them one by one with
   your screenshots and add what is missing.
   - **MX** must be there, with the same server and priority.
   - **TXT** records for SPF, DKIM and DMARC must be the same.
   - Every email record must be **DNS only** (grey cloud).
   - Leave the A records to GitHub (185.199...) for now.
3. Cloudflare shows two nameservers. Keep that page open.

## 5. Switch the nameservers at Strato

1. If DNSSEC is on at Strato, turn it off first and wait a day.
2. In the **DNS** tab, open the NS record, choose your own nameservers and enter the two
   from Cloudflare, each with a dot at the end.
   Is the NS setting greyed out? Strato blocks it while you have your own A, MX or SPF
   record there. Set those back to standard first, then switch right away. The website
   can be away for a while in between.
3. Wait until Cloudflare says the domain is **active**. This can take up to 24 hours.
4. **Test your email:** send a message from another address to info@hoshira.nl, and
   answer it. Something wrong? Compare the MX and TXT records again.

## 6. Let the website send email

1. Make a free account on [resend.com](https://resend.com) (100 emails a day).
2. **Domains** > add `hoshira.nl`. If it asks for a region, choose Ireland (EU).
3. Choose **Sign in to Cloudflare**, so the records are added for you. Doing it by hand?
   Copy every record exactly as Resend shows it, for example a TXT record
   `resend._domainkey` and CNAME records `rsend` and `send`. Set the CNAME records to
   **DNS only** (grey cloud). Don't change your own MX and SPF records.
4. **API Keys** > create a key with only **sending access**. Copy it.
5. In Cloudflare: **Workers & Pages** > `hoshira` > **Settings** > **Variables and
   Secrets** > add a **Secret** named `RESEND_API_KEY` and paste the key.
   Don't put this key in the code, in GitHub or in a chat.
6. On the `workers.dev` address, send the contact form and a withdrawal with your own
   address. Check that both emails arrive, also in your spam folder.

## 7. Put hoshira.nl on the new website

1. On GitHub: repository **Settings** > **Pages** > remove the custom domain.
2. In Cloudflare, **DNS**: delete only the A, AAAA and CNAME records of `hoshira.nl` and
   `www` that point to GitHub. Leave MX and TXT alone.
3. **Workers & Pages** > `hoshira` > **Settings** > **Domains & Routes** > **Add** >
   **Custom Domain** > `hoshira.nl`.
4. For `www`: add an A record `www` to `192.0.2.0` with the orange cloud on, and under
   **Rules** a redirect from www to `https://hoshira.nl`.
5. Open hoshira.nl and send one more test with the contact form.

From now on, every push to `main` puts the new version online by itself. The file
`.github/workflows/deploy.yml` was only for GitHub Pages, so you can delete it now.

## Before you take orders

- No yellow texts left on the site, and `TEST10` replaced or removed.
- Someone checked the returns and privacy texts.
- You accepted the data processing terms of Cloudflare and Resend.
