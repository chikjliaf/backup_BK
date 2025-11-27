const pool = require('@/lib/db');
const PDFDocument = require('pdfkit');
const { NextResponse } = require('next/server');

export async function GET(request, { params }) {
  const doc = new PDFDocument();
  let buffers = [];
  doc.on('data', buffers.push.bind(buffers));
  doc.on('end', async () => {
    const pdfData = Buffer.concat(buffers);
    const response = new NextResponse(pdfData);
    response.headers.set('Content-Type', 'application/pdf');
    response.headers.set('Content-Disposition', 'attachment; filename=laporan.pdf');
    return response;
  });

  const [laporan] = await pool.query("SELECT * FROM laporan_konseling WHERE pengajuan_id = ?", [params.id]);
  doc.fontSize(20).text("LAPORAN KONSELING", { align: "center" });
  doc.moveDown();
  doc.fontSize(14).text(`Hasil: ${laporan[0]?.hasil || "-"}`);
  doc.moveDown();
  doc.text(`Catatan: ${laporan[0]?.catatan || "-"}`);
  doc.end();
}