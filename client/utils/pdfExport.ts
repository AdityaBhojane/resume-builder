import html2pdf from 'html2pdf.js';

export interface ExportOptions {
  filename?: string;
  format?: 'a4' | 'letter';
  quality?: number;
}

export const exportToPDF = async (options: ExportOptions = {}) => {
  const {
    filename = 'resume.pdf',
    format = 'a4',
    quality = 0.95
  } = options;

  // Get the resume preview element
  const element = document.getElementById('resume-preview');

  if (!element) {
    throw new Error('Resume preview element not found');
  }

  try {
    // Clone the element to avoid modifying the original
    const clonedElement = element.cloneNode(true) as HTMLElement;

    // Set fixed dimensions to prevent overflow and blank pages
    clonedElement.style.cssText = `
      width: 8.27in !important;
      height: 11.69in !important;
      padding: 0.5in !important;
      margin: 0 !important;
      box-sizing: border-box !important;
      background-color: #ffffff !important;
      color: #000000 !important;
      overflow: hidden !important;
      font-family: system-ui, -apple-system, sans-serif !important;
      font-size: 10px !important;
      line-height: 1.3 !important;
      position: relative !important;
      page-break-inside: avoid !important;
      page-break-after: avoid !important;
    `;

    // Remove all interactive elements and fix icon alignment
    const elementsToRemove = clonedElement.querySelectorAll(`
      .group,
      [class*="hover:"],
      [class*="focus:"],
      [class*="transition"],
      button,
      .absolute,
      [class*="cursor-"],
      [class*="ring-"],
      .opacity-0,
      [style*="opacity: 0"]
    `);

    elementsToRemove.forEach(el => {
      try {
        if ((el.classList && el.classList.contains('absolute')) || el.tagName.toLowerCase() === 'button') {
          el.remove();
        }
      } catch (error) {
        // If there's an error checking classList, still try to remove buttons
        if (el.tagName.toLowerCase() === 'button') {
          el.remove();
        }
      }
    });

    // Fix SVG icons and text alignment with perfect baseline alignment
    const svgElements = clonedElement.querySelectorAll('svg');
    svgElements.forEach(svg => {
      svg.style.cssText = `
        width: 10px !important;
        height: 10px !important;
        display: inline-block !important;
        vertical-align: baseline !important;
        margin-right: 3px !important;
        margin-top: 0px !important;
        margin-bottom: 0px !important;
        flex-shrink: 0 !important;
        position: relative !important;
        top: 0px !important;
      `;
    });

    // Fix icon containers with perfect horizontal alignment
    const iconContainers = clonedElement.querySelectorAll('.flex.items-center');
    iconContainers.forEach(container => {
      const htmlContainer = container as HTMLElement;
      htmlContainer.style.cssText = `
        display: inline-flex !important;
        align-items: center !important;
        gap: 3px !important;
        margin-bottom: 0px !important;
        vertical-align: baseline !important;
        line-height: 1.0 !important;
        font-size: inherit !important;
        height: auto !important;
        min-height: 10px !important;
      `;
    });

    // Fix skill badges and background colors
    const skillBadges = clonedElement.querySelectorAll('.bg-gray-100, .rounded-full');
    skillBadges.forEach(badge => {
      const htmlBadge = badge as HTMLElement;
      htmlBadge.style.cssText = `

        color: #374151 !important;
        padding: 2px 8px !important;
        border-radius: 9999px !important;
        font-size: 10px !important;
        line-height: 1.2 !important;
        display: inline-block !important;
        margin: 1px !important;
        vertical-align: baseline !important;
        text-align: center !important;
      `;
    });

    // Fix personal info contact section alignment
    const contactInfo = clonedElement.querySelectorAll('.text-center');
    contactInfo.forEach(section => {
      const htmlSection = section as HTMLElement;
      htmlSection.style.cssText += `
        text-align: center !important;
        line-height: 1.3 !important;
      `;
    });

    // Fix gap spacing for flex containers
    const gapContainers = clonedElement.querySelectorAll('[class*="gap-"]');
    gapContainers.forEach(container => {
      const htmlContainer = container as HTMLElement;
      if (htmlContainer.classList.contains('gap-1')) {
        htmlContainer.style.gap = '4px !important';
      } else if (htmlContainer.classList.contains('gap-2')) {
        htmlContainer.style.gap = '8px !important';
      }
    });

    // Enhanced styling for better PDF export rendering
    const allSkillBadges = clonedElement.querySelectorAll('[class*="bg-gray"], .rounded-full, .px-2');
    allSkillBadges.forEach(badge => {
      const htmlBadge = badge as HTMLElement;
      if (htmlBadge.textContent && htmlBadge.textContent.trim()) {
        htmlBadge.style.cssText = `

          color: #1f2937 !important;
          padding: 1px 6px !important;
          border-radius: 3px !important;
          font-size: 9px !important;
          line-height: 1.1 !important;
          display: inline-block !important;
          margin: 0.5px 1px !important;
          vertical-align: baseline !important;
          text-align: center !important;
          border: none !important;
          box-shadow: none !important;
          font-weight: normal !important;
        `;
      }
    });

    // Fix all background elements for consistent rendering
    const backgroundElements = clonedElement.querySelectorAll('[class*="bg-"], [style*="background"]');
    backgroundElements.forEach(el => {
      const htmlEl = el as HTMLElement;
      try {
        if (htmlEl.classList.contains('bg-gray-50') || htmlEl.classList.contains('bg-muted')) {
          htmlEl.style.backgroundColor = '#f9fafb !important';
        } else if (htmlEl.classList.contains('bg-gray-100')) {
          htmlEl.style.backgroundColor = '#e5e7eb !important';
        } else if (htmlEl.classList.contains('bg-white')) {
          htmlEl.style.backgroundColor = '#ffffff !important';
        }
        htmlEl.style.backgroundImage = 'none !important';
      } catch (error) {
        // Skip elements that can't be styled
      }
    });

    // Improve contact icon containers for perfect alignment
    const contactContainers = clonedElement.querySelectorAll('.text-center .flex, .justify-center .flex');
    contactContainers.forEach(container => {
      const htmlContainer = container as HTMLElement;
      htmlContainer.style.cssText = `
        display: inline-flex !important;
        align-items: center !important;
        justify-content: center !important;
        gap: 2px !important;
        margin: 0 2px !important;
        vertical-align: middle !important;
        line-height: 1.0 !important;
        white-space: nowrap !important;
      `;
    });

    // Ensure proper text styling
    const allElements = clonedElement.querySelectorAll('*');
    allElements.forEach(el => {
      const htmlEl = el as HTMLElement;

      // Remove problematic classes and styles - handle different className types
      if (htmlEl.className && typeof htmlEl.className === 'string') {
        htmlEl.className = htmlEl.className
          .split(' ')
          .filter(cls =>
            !cls.includes('hover:') &&
            !cls.includes('focus:') &&
            !cls.includes('transition') &&
            !cls.includes('cursor-') &&
            !cls.includes('ring-') &&
            cls !== 'group' &&
            cls !== 'opacity-0'
          )
          .join(' ');
      } else if (htmlEl.className && typeof htmlEl.className === 'object' && 'baseVal' in htmlEl.className) {
        // Handle SVGAnimatedString for SVG elements
        const currentClasses = htmlEl.className.baseVal || '';
        if (typeof currentClasses === 'string') {
          htmlEl.className.baseVal = currentClasses
            .split(' ')
            .filter(cls =>
              !cls.includes('hover:') &&
              !cls.includes('focus:') &&
              !cls.includes('transition') &&
              !cls.includes('cursor-') &&
              !cls.includes('ring-') &&
              cls !== 'group' &&
              cls !== 'opacity-0'
            )
            .join(' ');
        }
      }

      // Fix text colors - safely check classList
      try {
        if (htmlEl.classList && (htmlEl.classList.contains('text-gray-600') || htmlEl.classList.contains('text-muted-foreground'))) {
          htmlEl.style.color = '#6B7280';
        }
        if (htmlEl.classList && htmlEl.classList.contains('text-gray-700')) {
          htmlEl.style.color = '#374151';
        }
        if (htmlEl.classList && htmlEl.classList.contains('text-gray-900')) {
          htmlEl.style.color = '#111827';
        }
      } catch (error) {
        // Skip classList operations if they fail for this element
        console.warn('Could not process classList for element:', htmlEl.tagName);
      }

      // Fix headings
      if (htmlEl.tagName === 'H1') {
        htmlEl.style.cssText = 'font-size: 18px !important; font-weight: bold !important; margin-bottom: 8px !important; color: #111827 !important;';
      }
      if (htmlEl.tagName === 'H2') {
        htmlEl.style.cssText = 'font-size: 14px !important; font-weight: 600 !important; margin-bottom: 6px !important; color: #111827 !important; border-bottom: 1px solid #E5E7EB !important; padding-bottom: 2px !important;';
      }
      if (htmlEl.tagName === 'H3') {
        htmlEl.style.cssText = 'font-size: 11px !important; font-weight: 600 !important; margin-bottom: 4px !important; color: #111827 !important;';
      }

      // Fix paragraphs and text
      if (htmlEl.tagName === 'P') {
        htmlEl.style.cssText = 'margin-bottom: 4px !important; line-height: 1.3 !important;';
      }

      // Fix spans with text alignment
      if (htmlEl.tagName === 'SPAN') {
        htmlEl.style.cssText += 'vertical-align: baseline !important; line-height: 1.2 !important;';
      }

      // Fix flex containers
      if (htmlEl.style.display === 'flex' || htmlEl.classList.contains('flex')) {
        htmlEl.style.cssText += `
          display: flex !important;
          align-items: center !important;
          line-height: 1.2 !important;
        `;
      }

      // Fix flex wrap containers
      if (htmlEl.classList.contains('flex-wrap')) {
        htmlEl.style.cssText += `
          display: flex !important;
          flex-wrap: wrap !important;
          align-items: center !important;
          gap: 4px !important;
        `;
      }
    });

    // Configure html2pdf options to prevent blank pages
    const opt = {
      margin: 0,
      filename,
      image: {
        type: 'jpeg',
        quality: quality
      },
      html2canvas: {
        scale: 1.5,
        useCORS: true,
        allowTaint: true,
        backgroundColor: '#ffffff',
        width: 794,
        height: 1123,
        scrollX: 0,
        scrollY: 0,
        x: 0,
        y: 0,
        windowWidth: 794,
        windowHeight: 1123
      },
      jsPDF: {
        unit: 'px',
        format: [794, 1123],
        orientation: 'portrait',
        compress: true,
        hotfixes: ['px_scaling']
      },
      pagebreak: {
        mode: 'avoid-all',
        before: '.page-break-before',
        after: '.page-break-after'
      }
    };

    // Generate and download the PDF
    await html2pdf().set(opt).from(clonedElement).save();
    return true;
  } catch (error) {
    console.error('PDF export failed:', error);
    throw new Error('Failed to export PDF. Please try again.');
  }
};

export const generatePreviewURL = async (options: ExportOptions = {}) => {
  const element = document.getElementById('resume-preview');

  if (!element) {
    throw new Error('Resume preview element not found');
  }

  try {
    const clonedElement = element.cloneNode(true) as HTMLElement;

    // Apply same styling as exportToPDF
    clonedElement.style.cssText = `
      width: 8.27in !important;
      height: 11.69in !important;
      padding: 0.5in !important;
      margin: 0 !important;
      box-sizing: border-box !important;
      background-color: #ffffff !important;
      color: #000000 !important;
      overflow: hidden !important;
      font-family: system-ui, -apple-system, sans-serif !important;
      font-size: 10px !important;
      line-height: 1.3 !important;
      position: relative !important;
      page-break-inside: avoid !important;
      page-break-after: avoid !important;
    `;

    // Apply same cleanup as exportToPDF
    const elementsToRemove = clonedElement.querySelectorAll(`
      .group,
      [class*="hover:"],
      [class*="focus:"],
      [class*="transition"],
      button,
      .absolute,
      [class*="cursor-"],
      [class*="ring-"],
      .opacity-0,
      [style*="opacity: 0"]
    `);

    elementsToRemove.forEach(el => {
      try {
        if ((el.classList && el.classList.contains('absolute')) || el.tagName.toLowerCase() === 'button') {
          el.remove();
        }
      } catch (error) {
        // If there's an error checking classList, still try to remove buttons
        if (el.tagName.toLowerCase() === 'button') {
          el.remove();
        }
      }
    });

    // Fix SVG icons and text alignment (same as exportToPDF)
    const svgElements = clonedElement.querySelectorAll('svg');
    svgElements.forEach(svg => {
      svg.style.cssText = `
        width: 10px !important;
        height: 10px !important;
        display: inline-block !important;
        vertical-align: baseline !important;
        margin-right: 3px !important;
        margin-top: 0px !important;
        margin-bottom: 0px !important;
        flex-shrink: 0 !important;
        position: relative !important;
        top: 0px !important;
      `;
    });

    const iconContainers = clonedElement.querySelectorAll('.flex.items-center');
    iconContainers.forEach(container => {
      const htmlContainer = container as HTMLElement;
      htmlContainer.style.cssText = `
        display: inline-flex !important;
        align-items: center !important;
        gap: 3px !important;
        margin-bottom: 0px !important;
        vertical-align: baseline !important;
        line-height: 1.0 !important;
        font-size: inherit !important;
        height: auto !important;
        min-height: 10px !important;
      `;
    });

    // Fix skill badges and background colors
    const skillBadges = clonedElement.querySelectorAll('.bg-gray-100, .rounded-full');
    skillBadges.forEach(badge => {
      const htmlBadge = badge as HTMLElement;
      htmlBadge.style.cssText = `

        color: #374151 !important;
        padding: 2px 8px !important;
        border-radius: 9999px !important;
        font-size: 10px !important;
        line-height: 1.2 !important;
        display: inline-block !important;
        margin: 1px !important;
        vertical-align: baseline !important;
        text-align: center !important;
      `;
    });

    // Fix personal info contact section alignment
    const contactInfo = clonedElement.querySelectorAll('.text-center');
    contactInfo.forEach(section => {
      const htmlSection = section as HTMLElement;
      htmlSection.style.cssText += `
        text-align: center !important;
        line-height: 1.3 !important;
      `;
    });

    // Fix gap spacing for flex containers
    const gapContainers = clonedElement.querySelectorAll('[class*="gap-"]');
    gapContainers.forEach(container => {
      const htmlContainer = container as HTMLElement;
      if (htmlContainer.classList.contains('gap-1')) {
        htmlContainer.style.gap = '4px !important';
      } else if (htmlContainer.classList.contains('gap-2')) {
        htmlContainer.style.gap = '8px !important';
      }
    });

    // Enhanced styling for better PDF preview rendering (same as export)
    const allSkillBadges = clonedElement.querySelectorAll('[class*="bg-gray"], .rounded-full, .px-2');
    allSkillBadges.forEach(badge => {
      const htmlBadge = badge as HTMLElement;
      if (htmlBadge.textContent && htmlBadge.textContent.trim()) {
        htmlBadge.style.cssText = `

          color: #1f2937 !important;
          padding: 1px 6px !important;
          border-radius: 3px !important;
          font-size: 9px !important;
          line-height: 1.1 !important;
          display: inline-block !important;
          margin: 0.5px 1px !important;
          vertical-align: baseline !important;
          text-align: center !important;
          border: none !important;
          box-shadow: none !important;
          font-weight: normal !important;
        `;
      }
    });

    // Fix all background elements for consistent rendering
    const backgroundElements = clonedElement.querySelectorAll('[class*="bg-"], [style*="background"]');
    backgroundElements.forEach(el => {
      const htmlEl = el as HTMLElement;
      try {
        if (htmlEl.classList.contains('bg-gray-50') || htmlEl.classList.contains('bg-muted')) {
          htmlEl.style.backgroundColor = '#f9fafb !important';
        } else if (htmlEl.classList.contains('bg-gray-100')) {
          htmlEl.style.backgroundColor = '#e5e7eb !important';
        } else if (htmlEl.classList.contains('bg-white')) {
          htmlEl.style.backgroundColor = '#ffffff !important';
        }
        htmlEl.style.backgroundImage = 'none !important';
      } catch (error) {
        // Skip elements that can't be styled
      }
    });

    // Improve contact icon containers for perfect alignment
    const contactContainers = clonedElement.querySelectorAll('.text-center .flex, .justify-center .flex');
    contactContainers.forEach(container => {
      const htmlContainer = container as HTMLElement;
      htmlContainer.style.cssText = `
        display: inline-flex !important;
        align-items: center !important;
        justify-content: center !important;
        gap: 2px !important;
        margin: 0 2px !important;
        vertical-align: middle !important;
        line-height: 1.0 !important;
        white-space: nowrap !important;
      `;
    });

    const opt = {
      margin: 0,
      image: {
        type: 'jpeg',
        quality: options.quality || 0.95
      },
      html2canvas: {
        scale: 1.5,
        useCORS: true,
        allowTaint: true,
        backgroundColor: '#ffffff',
        width: 794,
        height: 1123,
        scrollX: 0,
        scrollY: 0,
        x: 0,
        y: 0,
        windowWidth: 794,
        windowHeight: 1123
      },
      jsPDF: {
        unit: 'px',
        format: [794, 1123],
        orientation: 'portrait',
        compress: true,
        hotfixes: ['px_scaling']
      },
      pagebreak: {
        mode: 'avoid-all'
      }
    };

    // Generate PDF blob for preview
    const pdf = await html2pdf().set(opt).from(clonedElement).outputPdf('blob');
    return URL.createObjectURL(pdf);
  } catch (error) {
    console.error('PDF preview generation failed:', error);
    throw new Error('Failed to generate PDF preview');
  }
};
