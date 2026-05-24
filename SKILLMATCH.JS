// ===============================
// CLASSE PAI
// ===============================

class Pessoa {
  constructor(nome, area) {
    this.nome = nome;
    this.area = area;
  }
}

// ===============================
// CLASSE FILHA
// ===============================

class Candidato extends Pessoa {
  constructor(nome, area, habilidades, experienciaMeses) {
    super(nome, area);

    this.habilidades = habilidades;
    this.experienciaMeses = experienciaMeses;
  }
}

// ===============================
// CANDIDATO
// ===============================

const candidato = new Candidato(
  "Ana Souza",
  "Front-End",
  ["JavaScript", "HTML", "GitHub", "CSS"],
  8
);

// ===============================
// VAGAS
// ===============================

const vagas = [
  {
    empresa: "TechStart",
    cargo: "Front-End Júnior",
    requisitos: ["JavaScript", "GitHub", "CSS"]
  },

  {
    empresa: "CodeLab",
    cargo: "Estágio Front-End",
    requisitos: ["HTML", "CSS", "GitHub"]
  },

  {
    empresa: "WebSolutions",
    cargo: "Dev JavaScript",
    requisitos: ["JavaScript", "HTML", "React"]
  }
];

// ===============================
// LOOP PRINCIPAL
// ===============================

let melhorVaga = null;
let maiorCompatibilidade = 0;

vagas.forEach((vaga) => {

  console.log("================================");
  console.log("Empresa:", vaga.empresa);
  console.log("Cargo:", vaga.cargo);

  // habilidades encontradas
  const habilidadesEncontradas = vaga.requisitos.filter((requisito) =>
    candidato.habilidades.includes(requisito)
  );

  // habilidades faltantes
  const habilidadesFaltantes = vaga.requisitos.filter((requisito) =>
    !candidato.habilidades.includes(requisito)
  );

  // cálculo
  const compatibilidade =
    (habilidadesEncontradas.length / vaga.requisitos.length) * 100;

  console.log(
    "Compatibilidade:",
    compatibilidade.toFixed(0) + "%"
  );

  console.log(
    "Habilidades encontradas:",
    habilidadesEncontradas.join(", ")
  );

  console.log(
    "Habilidades faltantes:",
    habilidadesFaltantes.join(", ")
  );

  // classificação
  let classificacao = "";

  if (compatibilidade >= 80) {
    classificacao = "Alta compatibilidade";
  }
  else if (compatibilidade >= 50) {
    classificacao = "Média compatibilidade";
  }
  else {
    classificacao = "Baixa compatibilidade";
  }

  console.log("Classificação:", classificacao);

  // melhor vaga
  if (compatibilidade > maiorCompatibilidade) {
    maiorCompatibilidade = compatibilidade;
    melhorVaga = vaga;
  }

});

// ===============================
// RESULTADO FINAL
// ===============================

console.log("================================");
console.log("MELHOR VAGA");

console.log("Empresa:", melhorVaga.empresa);
console.log("Cargo:", melhorVaga.cargo);

console.log(
  "Compatibilidade:",
  maiorCompatibilidade.toFixed(0) + "%"
);