const citations = {
  rv2m: `@inproceedings{jing2026rv2m,
  title = {Retrieving Videos for Augmented Human Motion Generation},
  author = {Jing, Beibei and Zhang, Youjia and Song, Zikai and Zhou, Ruomiao and Guan, Tao and Yu, Junqing and Yang, Wei},
  booktitle = {2026 IEEE International Conference on Multimedia and Expo (ICME)},
  year = {2026},
  pages = {1--6},
  doi = {10.1109/ICME66108.2026.11791503},
  url = {https://ieeexplore.ieee.org/document/11791503/}
}`,
  fromonetomany: "@inproceedings{hua2027fromonetomany,\n  title = {From One to Many: Propagating Single Human Model to Egocentric Human-Human Interaction},\n  author = {Hua, Yilei and Jing, Beibei and Song, Zikai and Luo, Yawei and Guan, Tao and Yu, Junqing and Yang, Wei},\n  booktitle = {Proceedings of the AAAI Conference on Artificial Intelligence},\n  year = {2027},\n  note = {Accepted},\n  url = {https://openreview.net/forum?id=HipDivBSgx}\n}",
  unimoflow: "@inproceedings{hua2027unimoflow,\n  title = {UniMoFlow: Grounding Instruction-Driven 3D Human Motion Editing in Generation},\n  author = {Hua, Yilei and Jing, Beibei and Zheng, Ce and Zhou, Hanyu and Luo, Yawei and Yang, Wei},\n  booktitle = {Proceedings of the AAAI Conference on Artificial Intelligence},\n  year = {2027},\n  note = {Accepted},\n  url = {https://openreview.net/forum?id=UY7yuAwK12}\n}",
  movt: `@inproceedings{jing2026movt,
  title = {MoVT: Video-Augmented Motion Tokenizer for Text-to-Motion Generation},
  author = {Jing, Beibei and Guo, Tianle and Zhang, Youjia and Song, Zikai and Luo, Yawei and Yu, Junqing and Guan, Tao and Yang, Wei},
  booktitle = {Proceedings of the 34th ACM International Conference on Multimedia},
  year = {2026},
  doi = {10.1145/3767308.3834990},
  url = {https://arxiv.org/abs/2609.14965}
}`,
  amd: `@inproceedings{jing2024amd,
  title = {AMD: Anatomical Motion Diffusion with Interpretable Motion Decomposition and Fusion},
  author = {Jing, Beibei and Zhang, Youjia and Song, Zikai and Yu, Junqing and Yang, Wei},
  booktitle = {Proceedings of the AAAI Conference on Artificial Intelligence},
  volume = {38},
  number = {3},
  pages = {2643--2651},
  year = {2024},
  doi = {10.1609/aaai.v38i3.28042}
}`
,
  "image": "@article{jing2022image,\n  title = {Image generation step by step: animation generation-image translation},\n  author = {Jing, Beibei and Ding, Hongwei and Yang, Zhijun and Li, Bo and Liu, Qianlin},\n  journal = {Applied Intelligence},\n  volume = {52},\n  number = {7},\n  pages = {8087--8100},\n  year = {2022},\n  doi = {10.1007/s10489-021-02835-z}\n}",
  "video": "@article{jing2022video,\n  title = {Video prediction: a step-by-step improvement of a video synthesis network},\n  author = {Jing, Beibei and Ding, Hongwei and Yang, Zhijun and Li, Bo and Bao, Liyong},\n  journal = {Applied Intelligence},\n  volume = {52},\n  number = {4},\n  pages = {3640--3652},\n  year = {2022},\n  doi = {10.1007/s10489-021-02500-5}\n}",
  "denoise": "@article{jing2021denoising,\n  title = {Image double blind denoising algorithm combining with denoising convolutional neural network and conditional generative adversarial net},\n  author = {Jing, Beibei and Guo, Jia and Wang, Liqing and Chen, Jing and Ding, Hongwei},\n  journal = {Journal of Computer Applications},\n  volume = {41},\n  number = {6},\n  pages = {1767--1774},\n  year = {2021},\n  doi = {10.11772/j.issn.1001-9081.2020091355}\n}"
};
let toastTimeout;
function toast(message) {
  const node = document.querySelector('#toast');
  if (!node) return;
  clearTimeout(toastTimeout);
  node.textContent = message;
  node.classList.add('visible');
  toastTimeout = setTimeout(() => node.classList.remove('visible'), 2600);
}
async function copyText(text) {
  try { await navigator.clipboard.writeText(text); return true; }
  catch {
    const field = document.createElement('textarea');
    field.value = text; field.className = 'clipboard-field';
    document.body.append(field); field.select();
    const copied = document.execCommand('copy'); field.remove();
    return copied;
  }
}
document.querySelector('#copy-email')?.addEventListener('click', async () => {
  toast(await copyText('jingbeibei.ghyn@gmail.com') ? 'Email copied' : 'Please select and copy the email address.');
});

const citationURLs = [];
document.querySelectorAll('[data-citation]').forEach(button => {
  button.addEventListener('click', () => {
    const key = button.dataset.citation;
    const panel = document.getElementById('citation-' + key);
    if (!panel || !citations[key]) return;
    if (!panel.childElementCount) {
      const pre = document.createElement('pre'); pre.tabIndex = 0; pre.textContent = citations[key];
      const actions = document.createElement('div'); actions.className = 'citation-actions';
      const copy = document.createElement('button'); copy.type = 'button'; copy.textContent = 'Copy BibTeX';
      copy.addEventListener('click', async () => toast(await copyText(citations[key]) ? 'Citation copied' : 'Please select and copy the citation.'));
      const download = document.createElement('a'); download.textContent = 'Download .bib'; download.download = key + '.bib';
      download.href = URL.createObjectURL(new Blob([citations[key] + '\n'], {type: 'application/x-bibtex'}));
      citationURLs.push(download.href); actions.append(copy, download); panel.append(pre, actions);
    }
    panel.hidden = !panel.hidden;
    button.setAttribute('aria-expanded', String(!panel.hidden));
  });
});
window.addEventListener('pagehide', event => { if (!event.persisted) citationURLs.forEach(URL.revokeObjectURL); });

const menuButton = document.querySelector('.nav-toggle');
const siteNav = document.querySelector('.site-nav');
function closeMenu() {
  menuButton?.setAttribute('aria-expanded', 'false');
  menuButton?.setAttribute('aria-label', 'Open navigation');
  siteNav?.classList.remove('is-open');
}
menuButton?.addEventListener('click', () => {
  const open = menuButton.getAttribute('aria-expanded') !== 'true';
  menuButton.setAttribute('aria-expanded', String(open));
  menuButton.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
  siteNav?.classList.toggle('is-open', open);
});
siteNav?.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
document.addEventListener('keydown', event => { if (event.key === 'Escape' && menuButton?.getAttribute('aria-expanded') === 'true') { closeMenu(); menuButton.focus(); } });
document.addEventListener('click', event => { if (!event.target.closest('.site-header')) closeMenu(); });
document.querySelector('#print-cv')?.addEventListener('click', () => window.print());
