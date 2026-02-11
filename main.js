const alunos = [
    { nome: "Carlos", nota: 5.5 },
    { nome: "Ana Maria", nota: 9 },
    { nome: "Marcela", nota: 4 },
    { nome: "Julia", nota: 6 },
    { nome: "Nataniel", nota: 8.5 }
];

const alunosAprovados = alunos
    .filter(aluno => aluno.nota >= 6)
    .map(aluno => ({
        nome: aluno.nome,
        status: "Aprovado"
    }));

console.log(alunosAprovados);