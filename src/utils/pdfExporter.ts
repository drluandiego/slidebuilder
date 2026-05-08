export async function generatePDF(slides: { generated_html?: string; generated_title?: string }[], fileName: string) {
  const html2pdf = (await import('html2pdf.js')).default

  const container = document.createElement('div')
  container.style.width = '720pt'
  container.style.display = 'flex'
  container.style.flexDirection = 'column'
  container.style.gap = '20px'

  for (const slide of slides) {
    const wrapper = document.createElement('div')
    wrapper.style.width = '720pt'
    wrapper.style.height = '405pt'
    wrapper.style.pageBreakAfter = 'always'
    wrapper.style.position = 'relative'
    wrapper.style.overflow = 'hidden'

    if (slide.generated_html) {
      wrapper.innerHTML = slide.generated_html
    } else {
      wrapper.style.background = '#f5f5f0'
      wrapper.style.display = 'flex'
      wrapper.style.alignItems = 'center'
      wrapper.style.justifyContent = 'center'
      wrapper.innerHTML = `<h1 style="font-family:Outfit,sans-serif;font-size:32pt;color:#1a1a1a">${slide.generated_title || 'Slide'}</h1>`
    }

    container.appendChild(wrapper)
  }

  document.body.appendChild(container)

  const opt = {
    margin: 0,
    filename: `${fileName}.pdf`,
    image: { type: 'jpeg', quality: 0.98 },
    html2canvas: { scale: 2, useCORS: true },
    jsPDF: { unit: 'pt', format: [720, 405], orientation: 'landscape' as const },
  }

  await html2pdf().set(opt).from(container).save()

  document.body.removeChild(container)
}
