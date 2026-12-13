TCEH PRO AI 2.1 – API-KOODIN KORJATTU ALOITUSPAKETTI

Tämä paketti sisältää:
- Next.js-verkkosivun ja tekstikeskustelun
- /api/chat -palvelinreitin, joka käyttää OpenAI Responses API:a
- /api/health -tarkistuksen, joka kertoo löytyykö API-avain palvelimen asetuksista
- selkeämmät virheilmoitukset (401, 403, 404 ja 429)
- API-avaimen käsittelyn vain palvelimella

OLETUSMALLI
Jos OPENAI_MODEL-muuttujaa ei ole asetettu, käytetään mallia gpt-6-luna.
Voit vaihtaa mallin Vercelin Environment Variables -asetuksissa muuttujalla OPENAI_MODEL.
Mallin pitää olla saatavilla omalla OpenAI API -projektillasi.

TÄRKEÄÄ
Tämä on API-yhteyden tekninen aloitusversio, ei valmis tuotantopalvelu.
Kirjautuminen, käyttäjäkohtaiset käyttörajat, tietokanta, tiedostotallennus,
äänikeskustelu, Stripe-maksut ja ylläpitopaneeli eivät sisälly tähän ZIPiin.
Julkiseen käyttöön tarvitaan lisäksi kirjautuminen ja palvelinpuolinen käyttörajoitus,
jotta ulkopuoliset eivät voi käyttää API-avainta kuluihin.

VERCELIN YMPÄRISTÖMUUTTUJA
Name: OPENAI_API_KEY
Value: OpenAI Platformissa luotu salainen Secret API key
Valitse Production. Valitse Preview myös, jos testaat Preview-julkaisuja.
OPENAI_MODEL on vapaaehtoinen, koska koodissa on oletusmalli gpt-6-luna.

ASENNUS
1. Pura ZIP-tiedosto.
2. Tuo projektin sisältö GitHubiin tai korvaa nykyisen Vercel-projektin lähdekoodi tällä projektilla.
3. Vercelissä avaa Project -> Settings -> Environment Variables.
4. Lisää OPENAI_API_KEY ja valitse Production (sekä Preview, jos tarvitset testijulkaisuja).
5. Tallenna ja julkaise uusi deployment.

TESTAUS
1. Avaa sivuston osoite ja kirjoita viesti.
2. Avaa sivuston osoitteen perässä /api/health.
   - apiKeyConfigured: true tarkoittaa, että muuttuja löytyy.
   - Se EI vielä todista, että avain on hyväksytty.
3. Jos chat antaa 401-virheen, OpenAI ei hyväksy avainta.
   Varmista, että kopioit Secret API key -arvon OpenAI Platformista.
   Älä käytä Gmail-salasanaa, Vercelin tokenia tai ChatGPT-kirjautumistietoa.
4. Jos chat antaa 429-virheen, tarkista OpenAI API -tilin laskutus ja käyttörajat.

TURVALLISUUS
- Älä koskaan lisää avainta NEXT_PUBLIC_-muuttujaan.
- Älä laita avainta kooditiedostoon tai GitHubiin.
- Älä lähetä avainta keskusteluun tai kuvakaappaukseen.
- Jos avain on julkaistu tai jaettu, mitätöi se OpenAI Platformissa ja luo uusi.
