const puppeteer = require('puppeteer');
const fs = require('fs');
const path = require('path');

async function generatePDF(html, filename) {
    const browser = await puppeteer.launch();
    const page = await browser.newPage();

    await page.setContent(html, { waitUntil: 'networkidle0' });

    const pdfPath = path.join(__dirname, `../tickets/${filename}`);

    await page.pdf({
        path: pdfPath,
        format: 'A4'
    });

    await browser.close();

    return pdfPath;
}

module.exports = generatePDF;
