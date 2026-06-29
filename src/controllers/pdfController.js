// 1. On ENLÈVE le require tout en haut. On importera Puppeteer directement dans la fonction.

    exports.generatePdfFromHtml = async (req, res) => {
    try {
        const { html } = req.body;

        if (!html) {
            return res.status(400).json({ error: "Le champ 'html' est obligatoire dans le body." });
        }

        // 2. ICI : Import dynamique de Puppeteer (compatible avec CommonJS)
        const { default: puppeteer } = await import('puppeteer');

        // 3. Le reste du code reste exactement le même
      const browser = await puppeteer.launch({
          executablePath: process.env.PUPPETEER_EXECUTABLE_PATH || undefined,
          args: [
              '--no-sandbox',
              '--disable-setuid-sandbox',
              '--disable-dev-shm-usage',
              '--disable-gpu',
              '--no-zygote'
          ]
      });
        const page = await browser.newPage();

        await page.setContent(html, { waitUntil: 'networkidle0' });

        const pdfBuffer = await page.pdf({
            format: 'A4',
            printBackground: true,
            margin: { top: '20mm', right: '20mm', bottom: '20mm', left: '20mm' }
        });

        await browser.close();

        res.contentType("application/pdf");
        res.setHeader("Content-Disposition", "attachment; filename=document.pdf");

        return res.send(pdfBuffer);

    } catch (error) {
        console.error("Erreur lors de la génération du PDF :", error);
        return res.status(500).json({ error: "Une erreur est survenue lors de la génération du PDF." });
    }
};