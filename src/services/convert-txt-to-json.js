import fs from 'fs';
import path from 'path';

class TxtToNewJsonConverter {
  constructor() {
    this.jsonData = {
      site: {},
      branding: {},
      seo: {},
      capa: { bannerCapa: { conteudo: [] }, box: { conteudo: [] }, conteudo: [] },
      capitulos: []
    };
  }

  // Função principal que orquestra o parse
  parseTxtContent(txtContent) {
    console.log('📖 Iniciando conversão do TXT para JSON...');
    const lines = txtContent.split(/\r?\n/);
    let currentChapter = null;
    let currentSection = null;
    let currentPonto = null;
    let currentDetalhe = null;
    let currentElement = null;

    let i = 0;
    while (i < lines.length) {
      const line = lines[i].trim();

      if (!line || line.startsWith('>>')) {
        i++;
        continue;
      }

      if (line.startsWith('[Site]')) {
        currentElement = this.jsonData.site;
        i = this.processGenericBlock(lines, i + 1, currentElement);
      } else if (line.startsWith('[Branding]')) {
        currentElement = this.jsonData.branding;
        i = this.processGenericBlock(lines, i + 1, currentElement);
      } else if (line.startsWith('[SEO]')) {
        currentElement = this.jsonData.seo;
        i = this.processGenericBlock(lines, i + 1, currentElement);
      } else if (line.startsWith('[Capa]')) {
        currentElement = this.jsonData.capa;
        i = this.processContentBlock(lines, i + 1, currentElement);
      } else if (line.startsWith('[BannerCapa]')) {
        currentElement = this.jsonData.capa.bannerCapa;
        i = this.processContentBlock(lines, i + 1, currentElement);
      } else if (line.startsWith('[Box]')) {
        currentElement = this.jsonData.capa.box;
        i = this.processBoxContent(lines, i + 1, currentElement);
      } else if (line.startsWith('[Quadro]')) {
        // Se estivermos dentro de um Box, adiciona o quadro ao Box, senão à capa
        if (currentElement === this.jsonData.capa.box) {
          i = this.processQuadroInBox(lines, i + 1);
        } else {
          i = this.processQuadroInCapa(lines, i + 1);
        }
      } else if (line.startsWith('[Capitulo]')) {
        currentChapter = { id: '', slug: '', titulo: '', icone: '', conteudo: [], secoes: [] };
        this.jsonData.capitulos.push(currentChapter);
        currentElement = currentChapter;
        currentSection = null;
        currentPonto = null;
        currentDetalhe = null;
        i = this.processContentBlock(lines, i + 1, currentElement);
      } else if (line.startsWith('[Secao]')) {
        if (!currentChapter) {
          console.warn(`⚠️ Seção encontrada sem capítulo pai na linha ${i + 1}:`, line);
          i++;
          continue;
        }
        currentSection = { id: '', slug: '', titulo: '', icone: '', conteudo: [], pontos: [] };
        currentChapter.secoes.push(currentSection);
        currentElement = currentSection;
        currentPonto = null;
        currentDetalhe = null;
        i = this.processContentBlock(lines, i + 1, currentElement);
      } else if (line.startsWith('[Ponto]')) {
        if (!currentSection) {
          console.warn(`⚠️ Ponto encontrado sem seção pai na linha ${i + 1}:`, line);
          i++;
          continue;
        }
        currentPonto = { id: '', slug: '', titulo: '', icone: '', conteudo: [], detalhes: [] };
        currentSection.pontos.push(currentPonto);
        currentElement = currentPonto;
        currentDetalhe = null;
        i = this.processContentBlock(lines, i + 1, currentElement);
      } else if (line.startsWith('[Detalhe]')) {
        if (!currentPonto) {
          console.warn(`⚠️ Detalhe encontrado sem ponto pai na linha ${i + 1}:`, line);
          i++;
          continue;
        }
        currentDetalhe = { id: '', slug: '', titulo: '', descricao: '', conteudo: [] };
        currentPonto.detalhes.push(currentDetalhe);
        currentElement = currentDetalhe;
        i = this.processContentBlock(lines, i + 1, currentElement);
      } else {
        i++;
      }
    }

    console.log('✅ Conversão concluída');
    return this.jsonData;
  }

  // Processa um bloco de conteúdo genérico (Site, Branding, SEO)
  processGenericBlock(lines, startIndex, element) {
    let i = startIndex;
    while (i < lines.length) {
      const line = lines[i].trim();
      if (!line || line.startsWith('[')) return i;

      const [key, ...valueParts] = line.split(':');
      if (key && valueParts.length > 0) {
        element[key.trim()] = valueParts.join(':').trim();
      }
      i++;
    }
    return i;
  }

  // Processa um bloco de conteúdo que pode ter metadados e conteúdo sequencial
  processContentBlock(lines, startIndex, element) {
    let i = startIndex;
    while (i < lines.length) {
      const line = lines[i].trim();
      if (line.startsWith('[Site]') || line.startsWith('[Branding]') || line.startsWith('[SEO]') ||
          line.startsWith('[Capa]') || line.startsWith('[BannerCapa]') || line.startsWith('[Box]') ||
          line.startsWith('[Quadro]') || line.startsWith('[Capitulo]') || line.startsWith('[Secao]') ||
          line.startsWith('[Ponto]') || line.startsWith('[Detalhe]')) return i;

      if (!line) {
        i++;
        continue;
      }

      if (line.startsWith('Id:')) {
        element.id = line.replace('Id:', '').trim();
      } else if (line.startsWith('Titulo:')) {
        const titulo = line.replace('Titulo:', '').trim();
        element.titulo = titulo;
        if (element.hasOwnProperty('slug')) {
            element.slug = this.generateSlug(titulo);
        }
      } else if (line.startsWith('Icone:')) {
        element.icone = line.replace('Icone:', '').trim();
      } else if (line.startsWith('Descricao:')) {
        element.descricao = line.replace('Descricao:', '').trim();
      } else if (line.startsWith('Hiperlink:')) {
        element.hiperlink = line.replace('Hiperlink:', '').trim();
      } else if (line.startsWith('Texto:')) {
        const firstLineText = line.replace(/^Texto:/, '').trim();
        i = this.processTextBlock(lines, i + 1, element, firstLineText);
      } else if (line.startsWith('[Galeria]')) {
        i = this.processGalleryBlock(lines, i + 1, element);
      } else if (line.startsWith('Imagem:')) {
        i = this.processImageBlock(lines, i, element);
      } else if (line.startsWith('TituloLista:')) {
        i = this.processListBlock(lines, i, element);
      } else if (line.startsWith('Lista:')) {
        i = this.processListBlockWithoutTitle(lines, i, element);
      } else if (line.startsWith('TituloQuadro:')) {
        i = this.processQuadroBlock(lines, i, element);
      } else {
        // Linhas inesperadas são ignoradas
      }
      i++;
    }
    return i;
  }

  // Processa conteúdo específico do Box, tratando múltiplos blocos de diferentes tipos
  processBoxContent(lines, startIndex, element) {
    let i = startIndex;
    while (i < lines.length) {
      const line = lines[i].trim();
      
      // Condição de parada: nova tag principal
      if (line.startsWith('[') && !line.startsWith('[Quadro]')) {
        return i;
      }

      if (!line || line.startsWith('>>')) {
        i++;
        continue;
      }

      if (line.startsWith('Titulo:')) {
        i = this.processTituloInBox(lines, i, element);
      } else if (line.startsWith('Texto:')) {
        i = this.processTextoInBox(lines, i, element);
      } else if (line.startsWith('Imagem:')) {
        i = this.processImagemInBox(lines, i, element);
      } else if (line.startsWith('TituloLista:')) {
        i = this.processListaInBox(lines, i, element);
      } else if (line.startsWith('Lista:')) {
        i = this.processListaSemTituloInBox(lines, i, element);
      } else if (line.startsWith('TituloLink:')) {
        i = this.processLinkInBox(lines, i, element);
      } else if (line.startsWith('Aspas:')) {
        i = this.processAspasInBox(lines, i, element);
      } else if (line.startsWith('Icone:')) {
        i = this.processIconeInBox(lines, i, element);
      } else if (line.startsWith('[Quadro]')) {
        i = this.processQuadroInBox(lines, i + 1);
      } else {
        // Linhas inesperadas são ignoradas
        i++;
      }
    }
    return i;
  }

  // Processa título no Box
  processTituloInBox(lines, startIndex, element) {
    const titulo = lines[startIndex].replace('Titulo:', '').trim();
    element.conteudo.push({ tipo: 'titulo', dados: titulo });
    return startIndex + 1;
  }

  // Processa texto no Box
  processTextoInBox(lines, startIndex, element) {
    const textoLines = [];
    const firstLineText = lines[startIndex].replace(/^Texto:/, '').trim();
    
    // Ignora apenas a string vazia da linha "Texto:"
    if (firstLineText && firstLineText.trim() !== '') {
      if (firstLineText.startsWith('-')) {
        textoLines.push(firstLineText.substring(1).trim());
      } else {
        textoLines.push(firstLineText.trim());
      }
    }

    let i = startIndex + 1;
    while (i < lines.length) {
      const line = lines[i];
      const trimmedLine = line.trim();

      // Condição de parada: nova tag ou linha vazia
      const isNewTag = trimmedLine.startsWith('[') || /^[a-zA-Z_]+:/.test(trimmedLine);
      if (isNewTag || !trimmedLine) {
        break;
      }

      if (trimmedLine.startsWith('-')) {
        textoLines.push(trimmedLine.substring(1).trim());
      } else {
        textoLines.push(trimmedLine.trim());
      }
      i++;
    }

    if (textoLines.length > 0) {
      element.conteudo.push({ tipo: 'texto', dados: textoLines });
    }
    return i - 1;
  }

  // Processa imagem no Box
  processImagemInBox(lines, startIndex, element) {
    const src = lines[startIndex].replace('Imagem:', '').trim();
    let alt = '';
    
    // Procura pelo Alt: na próxima linha
    if (startIndex + 1 < lines.length && lines[startIndex + 1].trim().startsWith('Alt:')) {
      alt = lines[startIndex + 1].trim().replace('Alt:', '').trim();
    }
    
    element.conteudo.push({ tipo: 'imagem', dados: { src, alt } });
    return startIndex + (alt ? 2 : 1);
  }

  // Processa lista com título no Box
  processListaInBox(lines, startIndex, element) {
    const titulo = lines[startIndex].replace('TituloLista:', '').trim();
    const itens = [];
    let i = startIndex + 1;
    
    // Procura pela linha 'Lista:' ou itens diretos
    if (i < lines.length && lines[i].trim().startsWith('Lista:')) {
      const firstItem = lines[i].replace('Lista:', '').trim();
      if (firstItem.startsWith('-')) {
        itens.push(firstItem.substring(1).trim());
      }
      i++;
    }
    
    // Continua processando itens
    while (i < lines.length) {
      const line = lines[i].trim();
      
      // Condição de parada: nova tag ou linha vazia
      if (line.startsWith('[') || /^[a-zA-Z_]+:/.test(line) || !line) {
        break;
      }
      
      if (line.startsWith('-')) {
        itens.push(line.substring(1).trim());
      }
      i++;
    }
    
    element.conteudo.push({ tipo: 'lista', dados: { titulo, itens } });
    return i - 1;
  }

  // Processa lista sem título no Box
  processListaSemTituloInBox(lines, startIndex, element) {
    const itens = [];
    let i = startIndex;
    
    // Processa a primeira linha (que já é 'Lista:')
    const firstLine = lines[i].replace('Lista:', '').trim();
    if (firstLine.startsWith('-')) {
      itens.push(firstLine.substring(1).trim());
    }
    
    i++; // Avança para a próxima linha
    
    // Continua processando linhas de lista
    while (i < lines.length) {
      const line = lines[i].trim();
      
      // Condição de parada: nova tag ou linha vazia
      if (line.startsWith('[') || /^[a-zA-Z_]+:/.test(line) || !line) {
        break;
      }
      
      if (line.startsWith('-')) {
        itens.push(line.substring(1).trim());
      } else if (line.startsWith('Lista:')) {
        // Se encontrar outra linha 'Lista:', processa como parte da mesma lista
        const nextItem = line.replace('Lista:', '').trim();
        if (nextItem.startsWith('-')) {
          itens.push(nextItem.substring(1).trim());
        }
      } else {
        // Para se encontrar algo que não seja item de lista
        break;
      }
      i++;
    }
    
    element.conteudo.push({ tipo: 'lista', dados: { titulo: '', itens } });
    return i - 1;
  }

  // Processa link no Box
  processLinkInBox(lines, startIndex, element) {
    const titulo = lines[startIndex].replace('TituloLink:', '').trim();
    let url = '';
    
    // Procura pela linha UrlLink: na próxima linha
    if (startIndex + 1 < lines.length && lines[startIndex + 1].trim().startsWith('UrlLink:')) {
      url = lines[startIndex + 1].trim().replace('UrlLink:', '').trim();
    }
    
    element.conteudo.push({ tipo: 'link', dados: { titulo, url } });
    return startIndex + (url ? 2 : 1);
  }

  // Processa aspas no Box
  processAspasInBox(lines, startIndex, element) {
    const aspasLines = [];
    const firstLineText = lines[startIndex].replace(/^Aspas:/, '').trim();
    
    if (firstLineText.startsWith('-')) {
      aspasLines.push(firstLineText.substring(1).trim());
    } else {
      aspasLines.push(firstLineText.trim());
    }

    let i = startIndex + 1;
    while (i < lines.length) {
      const line = lines[i];
      const trimmedLine = line.trim();

      // Condição de parada: nova tag ou linha vazia
      const isNewTag = trimmedLine.startsWith('[') || /^[a-zA-Z_]+:/.test(trimmedLine);
      if (isNewTag || !trimmedLine) {
        break;
      }

      if (trimmedLine.startsWith('-')) {
        aspasLines.push(trimmedLine.substring(1).trim());
      } else {
        aspasLines.push(trimmedLine.trim());
      }
      i++;
    }

    if (aspasLines.length > 0) {
      element.conteudo.push({ tipo: 'aspas', dados: aspasLines });
    }
    return i - 1;
  }

  // Processa ícone no Box
  processIconeInBox(lines, startIndex, element) {
    const icone = lines[startIndex].replace('Icone:', '').trim();
    element.conteudo.push({ tipo: 'icone', dados: icone });
    return startIndex + 1;
  }

  // Função centralizada e corrigida para processar texto
  processTextBlock(lines, startIndex, element, firstLineText) {
    const textoLines = [];
    if (firstLineText) {
      // Remove o '-' se existir e mantém o HTML
      if (firstLineText.startsWith('-')) {
        textoLines.push(firstLineText.substring(1).trim());
      } else {
        textoLines.push(firstLineText.trim());
      }
    }

    let i = startIndex;
    while (i < lines.length) {
      const line = lines[i];
      const trimmedLine = line.trim();

      const isNewTag = trimmedLine.startsWith('[') || /^[a-zA-Z_]+:/.test(trimmedLine);
      if (isNewTag) {
        if (textoLines.length > 0) {
          element.conteudo.push({ tipo: 'texto', dados: textoLines });
        }
        return i - 1; // Devolve o controle para o loop anterior processar a nova tag
      }

      // Ignora comentários (>>) e processa todas as linhas de texto
      if (trimmedLine && !trimmedLine.startsWith('>>')) {
        // Remove o '-' se existir e mantém o HTML
        if (trimmedLine.startsWith('-')) {
          textoLines.push(trimmedLine.substring(1).trim());
        } else {
          textoLines.push(trimmedLine.trim());
        }
      }
      i++;
    }

    if (textoLines.length > 0) {
      element.conteudo.push({ tipo: 'texto', dados: textoLines });
    }
    return i - 1;
  }
  
  // Processa um bloco de imagem e seus atributos (Alt, DescricaoImagem, FonteImagem)
  processImageBlock(lines, startIndex, element) {
    const imageData = {
      src: lines[startIndex].replace('Imagem:', '').trim(),
      alt: '',
      descricao: '',
      fonte: ''
    };

    let i = startIndex + 1;
    while (i < lines.length) {
      const line = lines[i].trim();

      if (line.startsWith('Alt:')) {
        imageData.alt = line.replace('Alt:', '').trim();
      } else if (line.startsWith('DescricaoImagem:')) {
        imageData.descricao = line.replace('DescricaoImagem:', '').trim();
      } else if (line.startsWith('FonteImagem:')) {
        imageData.fonte = line.replace('FonteImagem:', '').trim();
      } else {
        // Linha não pertence aos atributos da imagem, parar.
        break;
      }
      i++;
    }

    element.conteudo.push({
      tipo: 'imagem',
      dados: imageData
    });

    // Retorna o índice da última linha lida (i - 1)
    return i - 1;
  }

  // Processa um bloco de galeria de imagens
  processGalleryBlock(lines, startIndex, element) {
    const galleryImages = [];
    let galleryDescription = '';
    let gallerySource = '';
    let i = startIndex;

    while (i < lines.length) {
      const line = lines[i].trim();

      // Stop condition for the gallery block itself
      // It should stop if it finds a new block tag, or a key-value pair that is not an image attribute or a gallery attribute
      if ((line.startsWith('[') || /^[a-zA-Z_]+:/.test(line)) &&
          !line.startsWith('Imagem:') &&
          !line.startsWith('DescricaoGaleria:') &&
          !line.startsWith('FonteGaleria:')) {
        break;
      }

      if (line.startsWith('DescricaoGaleria:')) {
        galleryDescription = line.replace('DescricaoGaleria:', '').trim();
      } else if (line.startsWith('FonteGaleria:')) {
        gallerySource = line.replace('FonteGaleria:', '').trim();
      } else if (line.startsWith('Imagem:')) {
        const imageData = {
          src: line.replace('Imagem:', '').trim(),
          alt: '',
          descricao: '',
          fonte: ''
        };

        let j = i + 1;
        while (j < lines.length) {
          const attrLine = lines[j].trim();
          if (attrLine.startsWith('Alt:')) {
            imageData.alt = attrLine.replace('Alt:', '').trim();
          } else if (attrLine.startsWith('DescricaoImagem:')) {
            imageData.descricao = attrLine.replace('DescricaoImagem:', '').trim();
          } else if (attrLine.startsWith('FonteImagem:')) {
            imageData.fonte = attrLine.replace('FonteImagem:', '').trim();
          } else if (attrLine === '' || attrLine.startsWith('>>')) {
            // Ignora linhas vazias e comentários entre atributos
          } else {
            // Any other line means the attributes for this image are done.
            break;
          }
          j++;
        }
        galleryImages.push(imageData);
        i = j - 1; // Move index to the last processed line
      }
      i++;
    }

    if (galleryImages.length > 0 || galleryDescription || gallerySource) {
      element.conteudo.push({
        tipo: 'galeria_imagens',
        dados: {
          images: galleryImages,
          descricaoGaleria: galleryDescription,
          fonteGaleria: gallerySource
        }
      });
    }

    return i -1; // Retorna o índice da última linha consumida por este bloco
  }

  processListBlock(lines, startIndex, element) {
      const titulo = lines[startIndex].replace('TituloLista:', '').trim();
      const itens = [];
      let i = startIndex + 1;
      if(i < lines.length && lines[i].trim().startsWith('Lista:')) {
          i++; // Pula a linha 'Lista:'
      }
      while(i < lines.length && !lines[i].trim().startsWith('[') && !/^[a-zA-Z_]+:/.test(lines[i].trim())) {
          if(lines[i].trim().startsWith('-')) {
              itens.push(lines[i].trim().substring(1).trim());
          }
          i++;
      }
      element.conteudo.push({ tipo: 'lista', dados: { titulo, itens } });
      return i - 1;
  }

  // Processa lista sem título
  processListBlockWithoutTitle(lines, startIndex, element) {
      const itens = [];
      let i = startIndex;
      
      // Processa a primeira linha (que já é 'Lista:')
      const firstLine = lines[i].replace('Lista:', '').trim();
      if (firstLine.startsWith('-')) {
          itens.push(firstLine.substring(1).trim());
      }
      
      i++; // Avança para a próxima linha
      
      // Continua processando linhas de lista
      while(i < lines.length && !lines[i].trim().startsWith('[') && !/^[a-zA-Z_]+:/.test(lines[i].trim())) {
          const line = lines[i].trim();
          if(line.startsWith('-')) {
              itens.push(line.substring(1).trim());
          } else if (line.startsWith('Lista:')) {
              // Se encontrar outra linha 'Lista:', processa como parte da mesma lista
              const nextItem = line.replace('Lista:', '').trim();
              if (nextItem.startsWith('-')) {
                  itens.push(nextItem.substring(1).trim());
              }
          } else {
              // Para se encontrar algo que não seja item de lista
              break;
          }
          i++;
      }
      
      element.conteudo.push({ tipo: 'lista', dados: { titulo: '', itens } });
      return i - 1;
  }

  processQuadroBlock(lines, startIndex, element) {
      const titulo = lines[startIndex].replace('TituloQuadro:', '').trim();
      const quadro = { titulo, icone: '', conteudo: [], alt: [], fonte: [] };
      let i = startIndex + 1;

      while (i < lines.length) {
          const line = lines[i].trim();

          // Stop condition: new major tag, new quadro, or any other sibling content tag
          // Also stop if we encounter a comment line (>>) that might indicate a new section
          if (
            line.startsWith('[') ||
            line.startsWith('TituloQuadro:') ||
            line.startsWith('TituloLista:') ||
            line.startsWith('Imagem:') ||
            line.startsWith('Texto:') ||
            line.startsWith('Aspas:') ||
            line.startsWith('TituloLink:') ||
            line.startsWith('>>')
          ) {
            break;
          }

          if (line.startsWith('IconeQuadro:')) {
              quadro.icone = line.replace('IconeQuadro:', '').trim();
          } else if (line.startsWith('TextoQuadro:')) {
              const textoLines = [];
              const firstLine = line.replace('TextoQuadro:', '').trim();
              if (firstLine.startsWith('-')) textoLines.push(firstLine.substring(1).trim());
              else if (firstLine) textoLines.push(firstLine);

              for (let j = i + 1; j < lines.length; j++) {
                  const subLine = lines[j].trim();
                  if (subLine.startsWith('[') || /^[a-zA-Z_]+:/.test(subLine) || subLine.startsWith('>>')) { 
                    i = j - 1; 
                    break; 
                  }
                  if (subLine.startsWith('-')) textoLines.push(subLine.substring(1).trim());
                  i = j;
              }
              if (textoLines.length > 0) {
                  quadro.conteudo.push({ tipo: 'texto', dados: textoLines });
              }
          } else if (line.startsWith('ListaQuadro:')) {
              const listaItens = [];
              const firstLine = line.replace('ListaQuadro:', '').trim();
              if (firstLine.startsWith('-')) listaItens.push(firstLine.substring(1).trim());

              for (let j = i + 1; j < lines.length; j++) {
                  const subLine = lines[j].trim();
                  if (subLine.startsWith('[') || /^[a-zA-Z_]+:/.test(subLine) || subLine.startsWith('>>')) { 
                    i = j - 1; 
                    break; 
                  }
                  if (subLine.startsWith('-')) listaItens.push(subLine.substring(1).trim());
                  i = j;
              }
              if (listaItens.length > 0) {
                  quadro.conteudo.push({ tipo: 'lista', dados: { titulo: '', itens: listaItens } });
              }
          } else if (line.startsWith('AltQuadro:')) {
              const altLines = [];
              const firstLine = line.replace('AltQuadro:', '').trim();
              if (firstLine.startsWith('-')) altLines.push(firstLine.substring(1).trim());

              for (let j = i + 1; j < lines.length; j++) {
                  const subLine = lines[j].trim();
                  if (subLine.startsWith('[') || /^[a-zA-Z_]+:/.test(subLine) || subLine.startsWith('>>')) { 
                    i = j - 1; 
                    break; 
                  }
                  if (subLine.startsWith('-')) altLines.push(subLine.substring(1).trim());
                  i = j;
              }
              quadro.alt = altLines;
          } else if (line.startsWith('FonteQuadro:')) {
              const fonteLines = [];
              const firstLine = line.replace('FonteQuadro:', '').trim();
              if (firstLine.startsWith('-')) fonteLines.push(firstLine.substring(1).trim());
              else if (firstLine) fonteLines.push(firstLine);

              for (let j = i + 1; j < lines.length; j++) {
                  const subLine = lines[j].trim();
                  if (subLine.startsWith('[') || /^[a-zA-Z_]+:/.test(subLine) || subLine.startsWith('>>')) { 
                    i = j - 1; 
                    break; 
                  }
                  if (subLine.startsWith('-')) fonteLines.push(subLine.substring(1).trim());
                  i = j;
              }
              quadro.fonte = fonteLines;
          }
          
          i++;
      }

      element.conteudo.push({ tipo: 'quadro', dados: quadro });
      return i - 1;
  }

  // Processa um quadro na capa
  processQuadroInCapa(lines, startIndex) {
    const quadro = { titulo: '', icone: '', conteudo: [] };
    let i = startIndex;

    while (i < lines.length) {
      const line = lines[i].trim();

      // Condição de parada: nova tag principal
      if (line.startsWith('[')) {
        break;
      }

      if (line.startsWith('Titulo:')) {
        quadro.titulo = line.replace('Titulo:', '').trim();
      } else if (line.startsWith('Icone:')) {
        quadro.icone = line.replace('Icone:', '').trim();
      } else if (line.startsWith('Texto:')) {
        const textoLines = [];
        const firstLine = line.replace('Texto:', '').trim();
        if (firstLine.startsWith('-')) textoLines.push(firstLine.substring(1).trim());
        else if (firstLine) textoLines.push(firstLine);

        for (let j = i + 1; j < lines.length; j++) {
          const subLine = lines[j].trim();
          if (subLine.startsWith('[') || /^[a-zA-Z_]+:/.test(subLine)) { 
            i = j - 1; 
            break; 
          }
          if (subLine.startsWith('-')) {
            textoLines.push(subLine.substring(1).trim());
          }
          i = j;
        }
        if (textoLines.length > 0) {
          quadro.conteudo.push({ tipo: 'texto', dados: textoLines });
        }
      } else if (line.startsWith('Imagem:')) {
        const imageData = {
          src: line.replace('Imagem:', '').trim(),
          alt: '',
          descricao: '',
          fonte: ''
        };

        let j = i + 1;
        while (j < lines.length) {
          const attrLine = lines[j].trim();
          if (attrLine.startsWith('Alt:')) {
            imageData.alt = attrLine.replace('Alt:', '').trim();
          } else if (attrLine.startsWith('DescricaoImagem:')) {
            imageData.descricao = attrLine.replace('DescricaoImagem:', '').trim();
          } else if (attrLine.startsWith('FonteImagem:')) {
            imageData.fonte = attrLine.replace('FonteImagem:', '').trim();
          } else {
            break; // Fim dos atributos da imagem
          }
          j++;
        }

        quadro.conteudo.push({
          tipo: 'imagem',
          dados: imageData
        });

        i = j - 1; // Atualiza o índice do loop principal
      }
      
      i++;
    }

    // Adiciona o quadro à capa
    this.jsonData.capa.conteudo.push({ tipo: 'quadro', dados: quadro });
    return i - 1;
  }

  // Processa um quadro dentro de um Box
  processQuadroInBox(lines, startIndex) {
    const quadro = { titulo: '', icone: '', conteudo: [] };
    let i = startIndex;

    while (i < lines.length) {
      const line = lines[i].trim();

      // Condição de parada: nova tag principal
      if (line.startsWith('[')) {
        break;
      }

      if (line.startsWith('Titulo:')) {
        quadro.titulo = line.replace('Titulo:', '').trim();
      } else if (line.startsWith('Icone:')) {
        quadro.icone = line.replace('Icone:', '').trim();
      } else if (line.startsWith('Texto:')) {
        const textoLines = [];
        const firstLine = line.replace('Texto:', '').trim();
        if (firstLine.startsWith('-')) textoLines.push(firstLine.substring(1).trim());
        else if (firstLine) textoLines.push(firstLine);

        for (let j = i + 1; j < lines.length; j++) {
          const subLine = lines[j].trim();
          if (subLine.startsWith('[') || /^[a-zA-Z_]+:/.test(subLine)) { 
            i = j - 1; 
            break; 
          }
          if (subLine.startsWith('-')) {
            textoLines.push(subLine.substring(1).trim());
          }
          i = j;
        }
        if (textoLines.length > 0) {
          quadro.conteudo.push({ tipo: 'texto', dados: textoLines });
        }
      } else if (line.startsWith('Imagem:')) {
        const imageData = {
          src: line.replace('Imagem:', '').trim(),
          alt: '',
          descricao: '',
          fonte: ''
        };

        let j = i + 1;
        while (j < lines.length) {
          const attrLine = lines[j].trim();
          if (attrLine.startsWith('Alt:')) {
            imageData.alt = attrLine.replace('Alt:', '').trim();
          } else if (attrLine.startsWith('DescricaoImagem:')) {
            imageData.descricao = attrLine.replace('DescricaoImagem:', '').trim();
          } else if (attrLine.startsWith('FonteImagem:')) {
            imageData.fonte = attrLine.replace('FonteImagem:', '').trim();
          } else {
            break; // Fim dos atributos da imagem
          }
          j++;
        }

        quadro.conteudo.push({
          tipo: 'imagem',
          dados: imageData
        });

        i = j - 1; // Atualiza o índice do loop principal
      }
      
      i++;
    }

    // Adiciona o quadro ao box
    this.jsonData.capa.box.conteudo.push({ tipo: 'quadro', dados: quadro });
    return i - 1;
  }


  generateSlug(titulo) {
    if (!titulo) return '';
    return titulo.toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9\s-]/g, '')
      .replace(/\s+/g, '-')
      .replace(/-+/g, '-')
      .replace(/(^-|-$)+/g, '');
  }
}

// Função principal para executar a conversão
async function convertTxtToJson() {
  const args = process.argv.slice(2);

  if (args.length < 2) {
    console.error('❌ Erro: Arquivos de entrada e saída são necessários.');
    console.log('Uso: node convert-txt-to-json.js <arquivo-de-entrada.txt> <arquivo-de-saida.json> [caminho-opcional-copia]');
    process.exit(1);
  }

  const txtFilePath = args[0];
  const jsonFilePath = args[1];
  const copyDestinationPath = args[2]; // Argumento opcional

  try {
    console.log(`🚀 Iniciando conversão de ${txtFilePath}...`);
    
    const converter = new TxtToNewJsonConverter();
    
    const txtContent = fs.readFileSync(txtFilePath, 'utf8');
    console.log('📖 Arquivo TXT lido com sucesso');
    
    const jsonData = converter.parseTxtContent(txtContent);
    console.log('✅ Conteúdo parseado com sucesso');
    
    // Salvar JSON no destino principal
    fs.writeFileSync(jsonFilePath, JSON.stringify(jsonData, null, 2));
    console.log(`💾 JSON salvo em: ${jsonFilePath}`);
    
    // Se um terceiro argumento for fornecido, copia o arquivo
    if (copyDestinationPath) {
      fs.writeFileSync(copyDestinationPath, JSON.stringify(jsonData, null, 2));
      console.log(`📋 JSON copiado para: ${copyDestinationPath}`);
    }
    
    console.log('🎉 Conversão finalizada com sucesso!');
    console.log('📊 Estatísticas:');
    console.log(`   - Capítulos: ${jsonData.capitulos.length}`);
    console.log(`   - Seções: ${jsonData.capitulos.reduce((acc, cap) => acc + (cap.secoes?.length || 0), 0)}`);
    console.log(`   - Pontos: ${jsonData.capitulos.reduce((acc, cap) => acc + (cap.secoes?.reduce((secAcc, sec) => secAcc + (sec.pontos?.length || 0), 0) || 0), 0)}`);
    
  } catch (error) {
    console.error('❌ Erro na conversão:', error);
    process.exit(1);
  }
}

// Executar se chamado diretamente
if (import.meta.url.startsWith('file:') && process.argv[1] === path.resolve(process.argv[1])) {
  // Não executar automaticamente - apenas exportar a classe
  // convertTxtToJson();
}

export { TxtToNewJsonConverter, convertTxtToJson };
