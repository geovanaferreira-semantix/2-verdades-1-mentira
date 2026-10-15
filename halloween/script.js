/* =========================================================
   CONFIGURAÇÕES
========================================================= */

const TOTAL_RODADAS = 5;
const TEMPO_RODADA = 15;


/* =========================================================
   VARIÁVEIS
========================================================= */

let nomeDono = "";
let nomeParticipante = "";

let codigoSala = "";
let playerId = "";

let afirmacoes = [];
let mentiraCorreta = null;

let respostaSelecionada = null;

let tempoRestante = TEMPO_RODADA;
let intervalo = null;

let souDono = false;

let jogadoresAtuais = {};
let respostasAtuais = {};

let rodadaAtual = 1;

let ouvindoSala = false;


/* =========================================================
   AVATARES / CARDS
   (cada jogador escolhe um destes antes de entrar)
========================================================= */

const AVATARES = [

    "card1",
    "card2",
    "card3",
    "card4",
    "card5",
    "card6",
    "card7",
    "card8",
    "card9",
    "card10",
    "card11",
    "card12"

];


let avatarEscolhidoDono =
    AVATARES[0];


let avatarEscolhidoParticipante =
    AVATARES[0];


function avatarUrl(seed) {

    if (
        AVATARES.includes(seed)
    ) {

        return (
            "avatares/" +
            seed +
            ".png"
        );

    }


    /* compatibilidade com jogadores antigos
       que ainda não tinham um card escolhido */

    return (
        "avatares/" +
        AVATARES[0] +
        ".png"
    );

}


function montarSeletorAvatares(
    containerId,
    aoSelecionar,
    avatarAtual
) {

    const container =
        document.getElementById(
            containerId
        );


    if (!container) {

        return;

    }


    container.innerHTML = "";


    AVATARES.forEach(seed => {

        const botao =
            document.createElement(
                "button"
            );


        botao.type =
            "button";


        botao.className =
            "avatar-opcao" +
            (
                seed ===
                avatarAtual
                    ? " selecionado"
                    : ""
            );


        botao.innerHTML =
            `<img src="${avatarUrl(seed)}" alt="Card ${seed}">`;


        botao.onclick =
            () => {

                aoSelecionar(
                    seed,
                    botao,
                    container
                );

            };


        container.appendChild(
            botao
        );

    });

}


function selecionarAvatarDono(
    seed,
    botao,
    container
) {

    avatarEscolhidoDono =
        seed;


    container
        .querySelectorAll(
            ".avatar-opcao"
        )
        .forEach(b => {

            b.classList.remove(
                "selecionado"
            );

        });


    botao.classList.add(
        "selecionado"
    );

}


function selecionarAvatarParticipante(
    seed,
    botao,
    container
) {

    avatarEscolhidoParticipante =
        seed;


    container
        .querySelectorAll(
            ".avatar-opcao"
        )
        .forEach(b => {

            b.classList.remove(
                "selecionado"
            );

        });


    botao.classList.add(
        "selecionado"
    );

}


document.addEventListener(
    "DOMContentLoaded",
    () => {

        montarSeletorAvatares(
            "avatarPickerDono",
            selecionarAvatarDono,
            avatarEscolhidoDono
        );


        montarSeletorAvatares(
            "avatarPickerParticipante",
            selecionarAvatarParticipante,
            avatarEscolhidoParticipante
        );

    }
);


/* =========================================================
   TROCAR DE TELA
========================================================= */

function mostrarTela(idTela) {

    const telas =
        document.querySelectorAll(".tela");


    telas.forEach(tela => {

        tela.classList.add("escondida");

    });


    const tela =
        document.getElementById(idTela);


    if (tela) {

        tela.classList.remove("escondida");

    }

}


/* =========================================================
   TELA INICIAL
========================================================= */

function mostrarCriarSala() {

    mostrarTela("telaCriarSala");


    document
        .getElementById("nomeDono")
        .focus();

}


function mostrarEntrarSala() {

    mostrarTela("telaEntrarSala");


    document
        .getElementById("codigoSala")
        .focus();

}


function voltarInicio() {

    limparMensagens();

    mostrarTela("telaInicial");

}


/* =========================================================
   CONTINUAR CRIAÇÃO
========================================================= */

function continuarCriacao() {

    const campoNome =
        document.getElementById("nomeDono");


    const nome =
        campoNome.value.trim();


    const erro =
        document.getElementById(
            "erroCriarSala"
        );


    if (nome === "") {

        erro.textContent =
            "Digite seu nome para continuar 😊";


        campoNome.focus();

        return;

    }


    nomeDono = nome;

    souDono = true;


    erro.textContent = "";


    const botao =
        document.getElementById(
            "botaoAcaoRodada"
        );


    if (botao) {

        botao.textContent =
            "CRIAR SALA 🎃";


        botao.onclick =
            criarSala;

    }


    mostrarTela(
        "telaCriarRodada"
    );


    document
        .getElementById("afirmacao1")
        .focus();

}


/* =========================================================
   ESCOLHER MENTIRA
========================================================= */

function selecionarMentira(numero) {

    mentiraCorreta = numero;


    const botoes =
        document.querySelectorAll(
            ".botao-mentira"
        );


    botoes.forEach(botao => {

        botao.classList.remove(
            "selecionado"
        );

    });


    if (botoes[numero - 1]) {

        botoes[numero - 1]
            .classList.add(
                "selecionado"
            );

    }

}


/* =========================================================
   GERAR CÓDIGO
========================================================= */

function gerarCodigoSala() {

    const caracteres =
        "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";


    let codigo = "";


    for (let i = 0; i < 6; i++) {

        const indice =
            Math.floor(
                Math.random() *
                caracteres.length
            );


        codigo += caracteres[indice];

    }


    return codigo;

}


/* =========================================================
   CRIAR SALA
========================================================= */

async function criarSala() {

    const afirmacao1 =
        document
            .getElementById("afirmacao1")
            .value
            .trim();


    const afirmacao2 =
        document
            .getElementById("afirmacao2")
            .value
            .trim();


    const afirmacao3 =
        document
            .getElementById("afirmacao3")
            .value
            .trim();


    const erro =
        document.getElementById(
            "erroRodada"
        );


    if (
        afirmacao1 === "" ||
        afirmacao2 === "" ||
        afirmacao3 === ""
    ) {

        erro.textContent =
            "Preencha as três afirmações para continuar 😊";

        return;

    }


    if (mentiraCorreta === null) {

        erro.textContent =
            "Escolha qual das três afirmações é a assombração 👻";

        return;

    }


    afirmacoes = [

        afirmacao1,
        afirmacao2,
        afirmacao3

    ];


    try {

        codigoSala =
            gerarCodigoSala();


        const jogadorRef =
            database
                .ref(
                    "salas/" +
                    codigoSala +
                    "/jogadores"
                )
                .push();


        playerId =
            jogadorRef.key;


        await database
            .ref(
                "salas/" +
                codigoSala
            )
            .set({

                dono:
                    nomeDono,

                afirmacoes:
                    afirmacoes,

                mentiraCorreta:
                    mentiraCorreta,

                status:
                    "esperando",

                rodada:
                    1,

                totalRodadas:
                    TOTAL_RODADAS,

                respostas:
                    {}

            });


        await database
            .ref(
                "salas/" +
                codigoSala +
                "/jogadores/" +
                playerId
            )
            .set({

                nome:
                    nomeDono,

                avatar:
                    avatarEscolhidoDono,

                dono:
                    true,

                pontos:
                    0

            });


        document
            .getElementById(
                "codigoGerado"
            )
            .textContent =
            codigoSala;


        document
            .getElementById(
                "nomeDonoSala"
            )
            .textContent =
            nomeDono;


        mostrarTela(
            "telaEspera"
        );


        ouvirSala();


        console.log(
            "Sala criada:",
            codigoSala
        );


    } catch (erroFirebase) {

        console.error(
            "Erro ao criar sala:",
            erroFirebase
        );


        erro.textContent =
            "Não foi possível criar a sala. Tente novamente.";

    }

}


/* =========================================================
   ENTRAR NA SALA
========================================================= */

async function entrarSala() {

    const codigo =
        document
            .getElementById(
                "codigoSala"
            )
            .value
            .trim()
            .toUpperCase();


    const nome =
        document
            .getElementById(
                "nomeParticipante"
            )
            .value
            .trim();


    const erro =
        document.getElementById(
            "erroEntrarSala"
        );


    if (codigo === "") {

        erro.textContent =
            "Digite o código da sala.";

        return;

    }


    if (codigo.length !== 6) {

        erro.textContent =
            "O código da sala deve ter 6 caracteres.";

        return;

    }


    if (nome === "") {

        erro.textContent =
            "Digite seu nome para entrar.";

        return;

    }


    try {

        const salaSnapshot =
            await database
                .ref(
                    "salas/" +
                    codigo
                )
                .once("value");


        if (
            !salaSnapshot.exists()
        ) {

            erro.textContent =
                "Sala não encontrada. Confira o código.";

            return;

        }


        const sala =
            salaSnapshot.val();


        if (
            sala.status !==
            "esperando"
        ) {

            erro.textContent =
                "Essa sala já começou a jogar.";

            return;

        }


        const jogadorRef =
            database
                .ref(
                    "salas/" +
                    codigo +
                    "/jogadores"
                )
                .push();


        playerId =
            jogadorRef.key;


        await jogadorRef.set({

            nome:
                nome,

            avatar:
                avatarEscolhidoParticipante,

            dono:
                false,

            pontos:
                0

        });


        codigoSala =
            codigo;


        nomeParticipante =
            nome;


        nomeDono =
            sala.dono;


        souDono =
            false;


        document
            .getElementById(
                "codigoGerado"
            )
            .textContent =
            codigo;


        document
            .getElementById(
                "nomeDonoSala"
            )
            .textContent =
            sala.dono;


        mostrarTela(
            "telaEspera"
        );


        ouvirSala();


    } catch (erroFirebase) {

        console.error(
            erroFirebase
        );


        erro.textContent =
            "Não foi possível entrar na sala. Tente novamente.";

    }

}


/* =========================================================
   OUVIR SALA
========================================================= */

function ouvirSala() {

    if (
        ouvindoSala ||
        !codigoSala
    ) {

        return;

    }


    ouvindoSala =
        true;


    database
        .ref(
            "salas/" +
            codigoSala
        )
        .on(
            "value",
            snapshot => {

                if (
                    !snapshot.exists()
                ) {

                    return;

                }


                const sala =
                    snapshot.val();


                jogadoresAtuais =
                    sala.jogadores ||
                    {};


                respostasAtuais =
                    sala.respostas ||
                    {};


                rodadaAtual =
                    sala.rodada ||
                    1;


                afirmacoes =
                    sala.afirmacoes ||
                    [];


                mentiraCorreta =
                    sala.mentiraCorreta;


                atualizarListaJogadores();


                atualizarNumeroRodada(
                    rodadaAtual
                );


                /* =========================
                   ESPERA
                ========================= */

                if (
                    sala.status ===
                    "esperando"
                ) {

                    atualizarControleAnfitriao();

                    return;

                }


                /* =========================
                   JOGANDO
                ========================= */

                if (
                    sala.status ===
                    "jogando"
                ) {

                    iniciarJogoComDados(
                        sala
                    );


                    setTimeout(
                        () => {

                            verificarTodosResponderam();

                        },
                        100
                    );


                    return;

                }


                /* =========================
                   RESULTADO
                ========================= */

                if (
                    sala.status ===
                    "resultado"
                ) {

                    mostrarResultadoComDados(
                        sala
                    );

                    return;

                }


                /* =========================
                   FINAL
                ========================= */

                if (
                    sala.status ===
                    "final"
                ) {

                    mostrarResultadoFinal(
                        sala
                    );

                }

            }
        );

}


/* =========================================================
   LISTA DE JOGADORES
========================================================= */

function atualizarListaJogadores() {

    const lista =
        document.getElementById(
            "listaJogadores"
        );


    if (!lista) {

        return;

    }


    lista.innerHTML = "";


    Object
        .keys(jogadoresAtuais)
        .forEach(id => {

            const jogador =
                jogadoresAtuais[id];


            const div =
                document.createElement(
                    "div"
                );


            div.className =
                "jogador";


            const coroa =
                jogador.dono
                    ? '<span class="coroa-badge">👑</span>'
                    : "";


            const seedAvatar =
                jogador.avatar ||
                jogador.nome;


            div.innerHTML = `
                <div class="avatar-wrap">
                    <img class="avatar" src="${avatarUrl(seedAvatar)}" alt="">
                    ${coroa}
                </div>
                <span>${escapeHtml(jogador.nome)}</span>
            `;


            lista.appendChild(
                div
            );

        });

}


/* =========================================================
   CONTROLE DO ANFITRIÃO
========================================================= */

function atualizarControleAnfitriao() {

    const botao =
        document.querySelector(
            "#telaEspera .botao-principal"
        );


    if (!botao) {

        return;

    }


    if (souDono) {

        botao.style.display =
            "block";


        botao.textContent =
            rodadaAtual === 1
                ? "INICIAR JOGO 🎃"
                : `INICIAR RODADA ${rodadaAtual} 🎃`;


        botao.onclick =
            iniciarJogo;

    }

    else {

        botao.style.display =
            "none";

    }

}


/* =========================================================
   INICIAR JOGO
========================================================= */

async function iniciarJogo() {

    if (!souDono) {

        return;

    }


    if (
        afirmacoes.length !== 3
    ) {

        alert(
            "A rodada ainda não foi configurada."
        );

        return;

    }


    try {

        await database
            .ref(
                "salas/" +
                codigoSala
            )
            .update({

                status:
                    "jogando",

                respostas:
                    {}

            });

    } catch (erro) {

        console.error(
            "Erro ao iniciar rodada:",
            erro
        );

    }

}


/* =========================================================
   INICIAR JOGO COM DADOS
========================================================= */

function iniciarJogoComDados(
    sala
) {

    afirmacoes =
        sala.afirmacoes ||
        [];


    mentiraCorreta =
        sala.mentiraCorreta;


    respostasAtuais =
        sala.respostas ||
        {};


    document
        .getElementById(
            "textoOpcao1"
        )
        .textContent =
        afirmacoes[0] ||
        "";


    document
        .getElementById(
            "textoOpcao2"
        )
        .textContent =
        afirmacoes[1] ||
        "";


    document
        .getElementById(
            "textoOpcao3"
        )
        .textContent =
        afirmacoes[2] ||
        "";


    const minhaResposta =
        respostasAtuais[
            playerId
        ];


    respostaSelecionada =
        minhaResposta
            ? minhaResposta.resposta
            : null;


    const opcoes =
        document.querySelectorAll(
            ".opcao"
        );


    opcoes.forEach(opcao => {

        opcao.classList.remove(
            "selecionada"
        );


        opcao.disabled =
            false;


        opcao.style.cursor =
            "pointer";

    });


    if (
        respostaSelecionada !==
        null &&
        respostaSelecionada !==
        undefined
    ) {

        if (
            opcoes[
                respostaSelecionada - 1
            ]
        ) {

            opcoes[
                respostaSelecionada - 1
            ]
                .classList.add(
                    "selecionada"
                );

        }


        bloquearOpcoes();

    }


    document
        .getElementById(
            "confirmacao"
        )
        .classList.add(
            "escondida"
        );


    mostrarTela(
        "telaJogo"
    );


    iniciarCronometro();


    atualizarStatusRespostas();

}


/* =========================================================
   CRONÔMETRO
========================================================= */

function iniciarCronometro() {

    clearInterval(
        intervalo
    );


    tempoRestante =
        TEMPO_RODADA;


    document
        .getElementById(
            "tempo"
        )
        .textContent =
        tempoRestante;


    if (
        respostasAtuais[
            playerId
        ]
    ) {

        return;

    }


    intervalo =
        setInterval(
            () => {

                tempoRestante--;


                document
                    .getElementById(
                        "tempo"
                    )
                    .textContent =
                    tempoRestante;


                if (
                    tempoRestante <=
                    0
                ) {

                    clearInterval(
                        intervalo
                    );


                    registrarResposta(
                        null
                    );

                }

            },
            1000
        );

}


/* =========================================================
   SELECIONAR RESPOSTA
========================================================= */

function selecionarResposta(
    numero
) {

    if (
        tempoRestante <= 0
    ) {

        return;

    }


    if (
        respostasAtuais[
            playerId
        ]
    ) {

        return;

    }


    respostaSelecionada =
        numero;


    const opcoes =
        document.querySelectorAll(
            ".opcao"
        );


    opcoes.forEach(opcao => {

        opcao.classList.remove(
            "selecionada"
        );

    });


    if (
        opcoes[numero - 1]
    ) {

        opcoes[numero - 1]
            .classList.add(
                "selecionada"
            );

    }


    document
        .getElementById(
            "respostaEscolhida"
        )
        .textContent =
        "0" +
        numero;


    document
        .getElementById(
            "confirmacao"
        )
        .classList.remove(
            "escondida"
        );

}


/* =========================================================
   CONFIRMAR RESPOSTA
========================================================= */

async function confirmarResposta() {

    if (
        respostaSelecionada ===
        null
    ) {

        return;

    }


    await registrarResposta(
        respostaSelecionada
    );

}


/* =========================================================
   REGISTRAR RESPOSTA
========================================================= */

async function registrarResposta(
    resposta
) {

    if (
        !codigoSala ||
        !playerId
    ) {

        return;

    }


    if (
        respostasAtuais[
            playerId
        ]
    ) {

        return;

    }


    clearInterval(
        intervalo
    );


    bloquearOpcoes();


    try {

        await database
            .ref(
                "salas/" +
                codigoSala +
                "/respostas/" +
                playerId
            )
            .set({

                resposta:
                    resposta,

                nome:
                    jogadoresAtuais[
                        playerId
                    ]?.nome ||
                    nomeParticipante ||
                    nomeDono

            });


        document
            .getElementById(
                "confirmacao"
            )
            .classList.add(
                "escondida"
            );


        atualizarStatusRespostas();


        await verificarTodosResponderam();


    } catch (erro) {

        console.error(
            "Erro ao registrar resposta:",
            erro
        );

    }

}


/* =========================================================
   STATUS DAS RESPOSTAS
========================================================= */

function atualizarStatusRespostas() {

    const total =
        Object.keys(
            jogadoresAtuais
        ).length;


    const respondidos =
        Object.keys(
            respostasAtuais
        ).length;


    const status =
        document.getElementById(
            "statusRespostas"
        );


    if (!status) {

        return;

    }


    status.textContent =
        `✅ ${respondidos} de ${total} jogadores responderam`;

}


/* =========================================================
   VERIFICAR TODOS RESPONDERAM
========================================================= */

async function verificarTodosResponderam() {

    if (!codigoSala) {

        return;

    }


    try {

        const snapshot =
            await database
                .ref(
                    "salas/" +
                    codigoSala
                )
                .once("value");


        if (
            !snapshot.exists()
        ) {

            return;

        }


        const sala =
            snapshot.val();


        if (
            sala.status !==
            "jogando"
        ) {

            return;

        }


        const jogadores =
            sala.jogadores ||
            {};


        const respostas =
            sala.respostas ||
            {};


        const totalJogadores =
            Object.keys(
                jogadores
            ).length;


        const totalRespostas =
            Object.keys(
                respostas
            ).length;


        console.log(
            "👥 Jogadores:",
            totalJogadores,
            "| 🗳️ Respostas:",
            totalRespostas
        );


        if (
            totalJogadores === 0 ||
            totalRespostas <
            totalJogadores
        ) {

            atualizarStatusRespostas();

            return;

        }


        const statusRef =
            database.ref(
                "salas/" +
                codigoSala +
                "/status"
            );


        const resultado =
            await statusRef.transaction(
                statusAtual => {

                    if (
                        statusAtual ===
                        "jogando"
                    ) {

                        return "resultado";

                    }


                    return;

                }
            );


        if (
            resultado.committed &&
            resultado.snapshot.val() ===
            "resultado"
        ) {

            const atualizacoes = {};


            Object.keys(
                respostas
            )
            .forEach(id => {

                const resposta =
                    respostas[id]
                        .resposta;


                const pontosAtuais =
                    jogadores[id]?.pontos ||
                    0;


                if (
                    resposta ===
                    sala.mentiraCorreta
                ) {

                    atualizacoes[
                        "jogadores/" +
                        id +
                        "/pontos"
                    ] =
                        pontosAtuais + 1;

                }

            });


            if (
                Object.keys(
                    atualizacoes
                ).length > 0
            ) {

                await database
                    .ref(
                        "salas/" +
                        codigoSala
                    )
                    .update(
                        atualizacoes
                    );

            }

        }

    } catch (erro) {

        console.error(
            "Erro ao verificar respostas:",
            erro
        );

    }

}


/* =========================================================
   MOSTRAR RESULTADO DA RODADA
========================================================= */

function mostrarResultadoComDados(
    sala
) {

    clearInterval(
        intervalo
    );


    afirmacoes =
        sala.afirmacoes ||
        afirmacoes;


    mentiraCorreta =
        sala.mentiraCorreta;


    respostasAtuais =
        sala.respostas ||
        {};


    const textoMentira =
        afirmacoes[
            mentiraCorreta - 1
        ];


    document
        .getElementById(
            "mentiraResultado"
        )
        .textContent =
        "0" +
        mentiraCorreta +
        " — " +
        textoMentira;


    const resultadoTexto =
        document.getElementById(
            "resultadoTexto"
        );


    const minhaResposta =
        respostasAtuais[
            playerId
        ]?.resposta;


    if (
        minhaResposta === null ||
        minhaResposta === undefined
    ) {

        resultadoTexto.textContent =
            "⏰ O tempo acabou e a assombração escapou!";

    }

    else if (
        minhaResposta ===
        mentiraCorreta
    ) {

        resultadoTexto.textContent =
            "🎃 Você acertou! Você desmascarou a assombração!";

    }

    else {

        resultadoTexto.textContent =
            "👻 Ihh, errou! Essa afirmação era verdadeira.";

    }


    const titulo =
        document.getElementById(
            "tituloResultado"
        );


    if (titulo) {

        titulo.textContent =
            "Resultado da rodada";

    }


    const resultadoRodada =
        document.getElementById(
            "resultadoRodada"
        );


    if (resultadoRodada) {

        resultadoRodada.style.display =
            "block";

    }


    const rankingFinal =
        document.getElementById(
            "rankingFinal"
        );


    if (rankingFinal) {

        rankingFinal.classList.add(
            "escondida"
        );

    }


    const botao =
        document.getElementById(
            "botaoResultado"
        );


    if (botao) {

        if (souDono) {

            botao.style.display =
                "block";


            botao.textContent =
                rodadaAtual <
                TOTAL_RODADAS
                    ? "PRÓXIMA RODADA →"
                    : "VER RANKING 🏆";


        } else {

            botao.style.display =
                "none";

        }

    }


    mostrarTela(
        "telaResultado"
    );

}


/* =========================================================
   PRÓXIMA RODADA
========================================================= */

function proximaRodada() {

    if (!souDono) {

        return;

    }


    if (
        rodadaAtual >=
        TOTAL_RODADAS
    ) {

        finalizarJogo();

        return;

    }


    rodadaAtual++;


    afirmacoes =
        [];


    mentiraCorreta =
        null;


    respostaSelecionada =
        null;


    document
        .getElementById(
            "afirmacao1"
        )
        .value =
        "";


    document
        .getElementById(
            "afirmacao2"
        )
        .value =
        "";


    document
        .getElementById(
            "afirmacao3"
        )
        .value =
        "";


    document
        .querySelectorAll(
            ".botao-mentira"
        )
        .forEach(botao => {

            botao.classList.remove(
                "selecionado"
            );

        });


    const erro =
        document.getElementById(
            "erroRodada"
        );


    if (erro) {

        erro.textContent =
            "";

    }


    const botao =
        document.getElementById(
            "botaoAcaoRodada"
        );


    if (botao) {

        botao.textContent =
            `INICIAR RODADA ${rodadaAtual} 🎃`;


        botao.onclick =
            iniciarNovaRodada;

    }


    mostrarTela(
        "telaCriarRodada"
    );

}


/* =========================================================
   INICIAR NOVA RODADA
========================================================= */

async function iniciarNovaRodada() {

    if (!souDono) {

        return;

    }


    const afirmacao1 =
        document
            .getElementById(
                "afirmacao1"
            )
            .value
            .trim();


    const afirmacao2 =
        document
            .getElementById(
                "afirmacao2"
            )
            .value
            .trim();


    const afirmacao3 =
        document
            .getElementById(
                "afirmacao3"
            )
            .value
            .trim();


    const erro =
        document.getElementById(
            "erroRodada"
        );


    if (
        afirmacao1 === "" ||
        afirmacao2 === "" ||
        afirmacao3 === ""
    ) {

        erro.textContent =
            "Preencha as três afirmações para continuar 😊";

        return;

    }


    if (
        mentiraCorreta === null
    ) {

        erro.textContent =
            "Escolha qual das três afirmações é a assombração 👻";

        return;

    }


    afirmacoes = [

        afirmacao1,
        afirmacao2,
        afirmacao3

    ];


    erro.textContent =
        "";


    try {

        await database
            .ref(
                "salas/" +
                codigoSala
            )
            .update({

                afirmacoes:
                    afirmacoes,

                mentiraCorreta:
                    mentiraCorreta,

                rodada:
                    rodadaAtual,

                respostas:
                    {},

                status:
                    "jogando"

            });


        console.log(
            "🚀 Rodada iniciada:",
            rodadaAtual
        );


    } catch (erroFirebase) {

        console.error(
            "Erro ao iniciar nova rodada:",
            erroFirebase
        );


        erro.textContent =
            "Não foi possível iniciar a rodada. Tente novamente.";

    }

}


/* =========================================================
   FINALIZAR JOGO
========================================================= */

async function finalizarJogo() {

    if (!souDono) {

        return;

    }


    try {

        await database
            .ref(
                "salas/" +
                codigoSala
            )
            .update({

                status:
                    "final"

            });

    } catch (erro) {

        console.error(
            "Erro ao finalizar:",
            erro
        );

    }

}


/* =========================================================
   RANKING FINAL
========================================================= */

function mostrarResultadoFinal(
    sala
) {

    clearInterval(
        intervalo
    );


    const jogadores =
        sala.jogadores ||
        {};


    const ranking =
        Object.values(
            jogadores
        )
        .sort(
            (a, b) =>
                (b.pontos || 0) -
                (a.pontos || 0)
        );


    const titulo =
        document.getElementById(
            "tituloResultado"
        );


    const resultadoRodada =
        document.getElementById(
            "resultadoRodada"
        );


    const rankingFinal =
        document.getElementById(
            "rankingFinal"
        );


    const botao =
        document.getElementById(
            "botaoResultado"
        );


    /* =========================
       TÍTULO
    ========================= */

    if (titulo) {

        titulo.textContent =
            "🏆 Ranking Assombrado";

    }


    /* =========================
       ESCONDER RESULTADO DA RODADA
    ========================= */

    if (resultadoRodada) {

        resultadoRodada.style.display =
            "none";

    }


    /* =========================
       MONTAR RANKING
    ========================= */

    if (rankingFinal) {

        rankingFinal.innerHTML = "";


        ranking.forEach(
            (jogador, index) => {

                const posicao =
                    index + 1;


                const linha =
                    document.createElement(
                        "div"
                    );


                linha.className =
                    "linha-ranking";


                let medalha;


                if (posicao === 1) {

                    medalha =
                        "🥇";

                }

                else if (posicao === 2) {

                    medalha =
                        "🥈";

                }

                else if (posicao === 3) {

                    medalha =
                        "🥉";

                }

                else {

                    medalha =
                        `${posicao}º`;

                }


                const pontos =
                    jogador.pontos || 0;


                const textoPontos =
                    pontos === 1
                        ? "moeda"
                        : "moedas";


                const seedAvatar =
                    jogador.avatar ||
                    jogador.nome;


                linha.innerHTML = `

                    <div class="avatar-wrap avatar-wrap-ranking">
                        <img class="avatar" src="${avatarUrl(seedAvatar)}" alt="">
                    </div>

                    <div class="posicao-ranking">
                        ${medalha}
                    </div>

                    <div class="nome-ranking">
                        ${escapeHtml(jogador.nome)}
                    </div>

                    <div class="pontos-ranking">
                        🪙 ${pontos}
                        <span>
                            ${textoPontos}
                        </span>
                    </div>

                `;


                rankingFinal.appendChild(
                    linha
                );

            }
        );


        rankingFinal.classList.remove(
            "escondida"
        );

    }


    /* =========================
       ESCONDER BOTÃO
    ========================= */

    if (botao) {

        botao.style.display =
            "none";

    }


    mostrarTela(
        "telaResultado"
    );


    console.log(
        "🏆 Ranking final:",
        ranking
    );

}


/* =========================================================
   ATUALIZAR NÚMERO DA RODADA
========================================================= */

function atualizarNumeroRodada(
    numero
) {

    const elemento =
        document.getElementById(
            "numeroRodada"
        );


    if (elemento) {

        elemento.textContent =
            String(numero)
                .padStart(2, "0");

    }

}


/* =========================================================
   BLOQUEAR OPÇÕES
========================================================= */

function bloquearOpcoes() {

    const opcoes =
        document.querySelectorAll(
            ".opcao"
        );


    opcoes.forEach(opcao => {

        opcao.disabled =
            true;


        opcao.style.cursor =
            "default";

    });

}


/* =========================================================
   ESCAPAR HTML
========================================================= */

function escapeHtml(
    texto
) {

    const div =
        document.createElement(
            "div"
        );


    div.textContent =
        texto || "";


    return div.innerHTML;

}


/* =========================================================
   LIMPAR MENSAGENS
========================================================= */

function limparMensagens() {

    const erroCriar =
        document.getElementById(
            "erroCriarSala"
        );


    const erroEntrar =
        document.getElementById(
            "erroEntrarSala"
        );


    const erroRodada =
        document.getElementById(
            "erroRodada"
        );


    if (erroCriar) {

        erroCriar.textContent =
            "";

    }


    if (erroEntrar) {

        erroEntrar.textContent =
            "";

    }


    if (erroRodada) {

        erroRodada.textContent =
            "";

    }

}