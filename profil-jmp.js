(() => {
  const script = document.currentScript;
  const block = document.createElement('template');
  const heading = script.hasAttribute('data-primary') ? 'h1' : 'h2';
  block.innerHTML = `<style>
.profil-recherche {color:#f5f4ef; font-family:'EB Garamond',Georgia,serif; text-align:left;}
.profil-recherche #profil-nom {margin:0; color:inherit; letter-spacing:normal; text-transform:none;}
.profil-recherche { display:grid; grid-template-columns: 2fr 3fr; gap:2.2rem; align-items:center; margin-bottom:2.2rem; }
.profil-recherche #profil-nom { font:600 clamp(1.75rem,3vw,2.25rem)/1.1 'EB Garamond',Georgia,serif; }
.profil-recherche p { margin-top:.55rem; font-size:1.12rem; line-height:1.3; }
.profil-recherche .affiliation { font:400 .84rem/1.65 'Inter',sans-serif; color:#c2cedb; }
.profil-recherche ul { list-style:none; padding-left:1.65rem; border-left:2px solid var(--bleu-vif,#1e88e5); font-size:1.08rem; line-height:1.4; }
.profil-recherche li + li { margin-top:.5rem; }
.profil-recherche a { color:#91caff; text-underline-offset:.18em; }
@media (max-width: 860px) {
  .profil-recherche { grid-template-columns:1fr; gap:1.3rem; }
  .profil-recherche ul { padding-left:1rem; }
}

.profil-recherche.profil-large {max-width:1100px; box-sizing:border-box; margin:0 auto; padding:3rem 4rem 2rem;}
@media(max-width:860px){.profil-recherche.profil-large{padding:2rem 1.5rem;}}
</style>
<section class="profil-recherche" aria-labelledby="profil-nom">
  <div>
    <${heading} id="profil-nom">Jean-Michel Perez</${heading}>
    <p>Professeur des universités en sciences de l’éducation et de la formation</p>
    <p class="affiliation">Université de Lorraine · INSPÉ de Lorraine · Nancy<br>LISEC (RNSR 199713862K)</p>
  </div>
  <ul>
    <li>Président de l’association <a href="https://www.ophris.fr/?page_id=33">OPHRIS</a> depuis 2011</li>
    <li>Directeur du LISEC Lorraine (2018-2022)</li>
    <li>Directeur du pôle scientifique Connaissance, Langage, Communication, Sociétés (CLCS), depuis 2022</li>
    <li>Membre titulaire nommé du CNU, 70ᵉ section, depuis <a href="https://www.enseignementsup-recherche.gouv.fr/fr/bo/2026/Hebdo48/ESRH2631896A" aria-label="2026, arrêté de nomination au Bulletin officiel">2026</a></li>
  </ul>
</section>`;
  if (!script.hasAttribute('data-inline')) block.content.querySelector('section').classList.add('profil-large');
  script.replaceWith(block.content);
})();
