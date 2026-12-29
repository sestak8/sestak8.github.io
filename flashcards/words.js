// Jedna kartička na řádek: slovo | výslovnost | překlad
// U frází navíc: | příklad | poznámka
const DECKS = [
{ id: "words", name: "Slovíčka", cards: `
veil | /veɪl/ | závoj; zahalit, zakrýt
hollow | /ˈhɒləʊ/ | dutý, prázdný; propadlý (tváře); dutina, prohlubeň
turf | /tɜːf/ | trávník, drn; (hovor.) teritorium, revír
damp | /dæmp/ | vlhký, navlhlý; vlhkost
lank | /læŋk/ | splihlý, zplihlý (vlasy); vytáhlý, hubený
bedewed | /bɪˈdjuːd/ | orosený, zvlhlý (rosou, slzami)
timid | /ˈtɪmɪd/ | bázlivý, nesmělý, ostýchavý
clad | /klæd/ | oděný, oblečený; pokrytý, obložený
marrow | /ˈmærəʊ/ | (kostní) dřeň, morek; jádro, podstata; (BrE) dýně (tykev)
incantation | /ˌɪnkænˈteɪʃn/ | zaklínadlo, zaříkávání, kouzelná formule
hew | /hjuː/ | tesat, otesat; sekat, kácet
hue | /hjuː/ | odstín, barva, nádech
trot | /trɒt/ | klus; klusat, cupitat
sheath | /ʃiːθ/ | pochva (na meč, nůž), pouzdro; obal, plášť
heedless | /ˈhiːdləs/ | bezstarostný, nedbající, lehkomyslný
gaily | /ˈɡeɪli/ | vesele, radostně; pestře, křiklavě
girth | /ɡɜːθ/ | obvod, objem; (u koně) podbřišník
dike | /daɪk/ | hráz, násep; příkop, strouha
furlong | /ˈfɜːlɒŋ/ | furlong (délková míra, cca 201 m, 1/8 míle)
rutted | /ˈrʌtɪd/ | rozježděný, plný vyjetých kolejí (cesta)
wholly | /ˈhəʊlli/ | zcela, úplně, naprosto
wary | /ˈweəri/ | ostražitý, opatrný, obezřetný
plodded | /ˈplɒdɪd/ | plahočil se, těžce kráčel, vláčel se (od plod)
barring | /ˈbɑːrɪŋ/ | kromě, s výjimkou, pokud nedojde k (barring accidents: nestane-li se nehoda)
to bar | /bɑː/ | zatarasit, zahradit; zakázat, zabránit (komu v čem); zamknout na závoru
uncouth | /ʌnˈkuːθ/ | neotesaný, hrubý, nevychovaný
rustic | /ˈrʌstɪk/ | venkovský, selský, rustikální; prostý, neuhlazený
causeway | /ˈkɔːzweɪ/ | násep, hráz se silnicí (přes vodu nebo močál)
gruffly | /ˈɡrʌfli/ | nevrle, příkře, bručivě (drsným hlasem)
bustling | /ˈbʌslɪŋ/ | rušný, hemžící se, plný ruchu; čilý, spěchající
slowcoach | /ˈsləʊkəʊtʃ/ | (BrE, hovor.) loudal, loudavec, šnek
parlour | /ˈpɑːlə/ | salon, přijímací pokoj, obývací pokoj; salon (ice-cream parlour: zmrzlinárna)
tankard | /ˈtæŋkəd/ | korbel, džbánek (na pivo, často s víčkem)
shanks | /ʃæŋks/ | holeně, nohy (hovor.); on Shanks's pony: po svých, pěšky
wry | /raɪ/ | ironický, kousavý (humor); křivý, kyselý (úsměv, úšklebek)
clasp | /klɑːsp/ | sevřít, stisknout, obejmout; spona, přezka; sevření, stisk
gaping | /ˈɡeɪpɪŋ/ | zející, rozšklebený (díra, rána); s otevřenou pusou, civící
capered | /ˈkeɪpəd/ | skotačil, poskakoval, dováděl (od caper)
swarthy | /ˈswɔːði/ | snědý, tmavé pleti
perturbed | /pəˈtɜːbd/ | znepokojený, rozrušený, vyvedený z míry
huff | /hʌf/ | in a huff: uražený, dotčený, naštvaný; funět, oddechovat; (hovor.) durdit se
tumbling | /ˈtʌmblɪŋ/ | padající, řítící se, kutálející se; prudce klesající (ceny); překotný
sneering | /ˈsnɪərɪŋ/ | posměšný, pohrdavý, ušklíbající se
trodden | /ˈtrɒdn/ | (vy)šlapaný, ušlapaný (od tread: šlapat, kráčet)
fidgeted | /ˈfɪdʒɪtɪd/ | vrtěl se, ošíval se, neposeděl; nervózně si pohrával (s čím)
cleft | /kleft/ | rozsedlina, puklina, štěrbina; rozštěpený, rozpolcený; důlek (na bradě)
falter | /ˈfɔːltə/ | zakolísat, zaváhat; klopýtnout, zavrávorat; zadrhávat (v řeči)
deacon | /ˈdiːkən/ | jáhen; (v protestantských církvích) diakon, starší sboru
iota | /aɪˈəʊtə/ | ani za mák, ani trochu (not an iota); jota (řecké písmeno)
pate | /peɪt/ | (zastar., žert.) hlava, temeno, lebka (bald pate: pleš)
uptake | /ˈʌpteɪk/ | chápání (quick on the uptake: chápavý); přijetí, využívání; příjem, vstřebávání (látky)
subsided | /səbˈsaɪdɪd/ | utichl, ustoupil, polevil, opadl; poklesl, sesedl se (půda)
hinder | /ˈhɪndə/ | bránit, překážet, ztěžovat, brzdit
nigh | /naɪ/ | (zastar., kniž.) blízko, poblíž; téměř, skoro (well-nigh impossible: téměř nemožné)
clutch | /klʌtʃ/ | sevřít, chňapnout, křečovitě se chytit; spojka (v autě); sevření, spáry; snůška vajec
wretch | /retʃ/ | ubožák, chudák, nešťastník; (hanl.) bídák, darebák
bolster | /ˈbəʊlstə/ | podpořit, posílit, vzpružit; podhlavník, válcový polštář
shutters | /ˈʃʌtəz/ | okenice, rolety, žaluzie; (fot.) závěrka
hearth | /hɑːθ/ | krb, ohniště, plotna před krbem; (přen.) domov, rodinný krb (hearth and home)
worthies | /ˈwɜːðiz/ | (často žert.) hodnostáři, vážené osobnosti, místní honorace
quagmire | /ˈkwæɡmaɪə/ | bažina, močál, slatina; (přen.) šlamastyka, bezvýchodná situace
midge | /mɪdʒ/ | pakomár, muška (drobný komár)
tussock | /ˈtʌsək/ | trs trávy, drn, bult (v bažině)
frantic | /ˈfræntɪk/ | zběsilý, horečnatý, šílený (spěch, snaha); zoufalý, vyděšený, nepříčetný (strachem)
conical | /ˈkɒnɪkl/ | kuželovitý, kuželový, kónický
barren | /ˈbærən/ | pustý, holý, neúrodný (krajina, půda); neplodný; (přen.) bezvýsledný, prázdný
wraith | /reɪθ/ | přízrak, zjevení, duch (Ringwraith u Tolkiena: Prstenový přízrak)
earnestness | /ˈɜːnɪstnəs/ | vážnost, opravdovost, upřímnost, horlivost
undulating | /ˈʌndjuleɪtɪŋ/ | zvlněný, vlnitý (krajina); vlnící se, kolébavý
cunningly | /ˈkʌnɪŋli/ | lstivě, mazaně, prohnaně; důmyslně, chytře, šikovně (vymyšlený, ukrytý)
dell | /del/ | (kniž.) údolíčko, úžlabina, lesní dolík
hewn | /hjuːn/ | tesaný, otesaný, vytesaný (rough-hewn: hrubě otesaný); příčestí od hew
concealment | /kənˈsiːlmənt/ | ukrytí, skrývání, zatajení; úkryt
sombre | /ˈsɒmbə/ | ponurý, chmurný, zasmušilý; tmavý, temný (barva)
cairn | /keən/ | mohyla, kamenná mohyla; kamenný mužik (značka na cestě)
frugal | /ˈfruːɡl/ | šetrný, spořivý, skromný; prostý, skrovný (jídlo)
maimed | /meɪmd/ | zmrzačený, zohavený; těžce zraněný
trudge | /trʌdʒ/ | plahočit se, vléct se, těžce kráčet; únavná chůze, trmácení
sullen | /ˈsʌlən/ | zamračený, nevrlý, zachmuřený, mrzutý; (o obloze) pochmurný, olověný
perilous | /ˈperələs/ | nebezpečný, riskantní, hrozivý
cloven | /ˈkləʊvn/ | rozštěpený, rozpolcený (cloven hoof: rozdvojené kopyto); příčestí od cleave
encumbered | /ɪnˈkʌmbəd/ | zatížený, obtěžkaný, omezený (čím); zadlužený (majetek)
dale | /deɪl/ | (kniž., sev. Anglie) údolí, dol
` },
{ id: "phrases", name: "Fráze", cards: `
put it on the line | /ˌpʊt ɪt ɒn ðə ˈlaɪn/ | To risk something important, like your job, money or reputation, for something you believe in. | She put her career on the line to report the problem. | "Lay it on the line" is different: it means to say something very directly.
get your ducks in a row | /ˌɡet jɔː ˈdʌks ɪn ə ˈrəʊ/ | To get everything organised and ready before you start something. | Let's get our ducks in a row before the meeting with the client.
we shall see what we shall see | /wiː ˌʃæl ˈsiː wɒt wiː ˌʃæl ˈsiː/ | You'll have to wait to find out what happens. Often said with some doubt. | He says he'll be on time this time. Well, we shall see what we shall see. | Old-fashioned. In everyday speech, "we'll see" is more common.
to be in awe (of something) | /tə bi ɪn ˈɔː/ | To feel deep amazement and respect for someone or something. | I was in awe of how calm she stayed during the crisis.
` }
];
