// js/app.js

// Componente Sobre
const Sobre = () => {
    return React.createElement('div', { className: 'app-container' },
        // Header
        React.createElement('header', null,
            React.createElement('div', { className: 'logo-container' },
                React.createElement('img', { src: 'img/Logo.png', alt: 'Logo IFSP', className: 'logo' }),
                React.createElement('h1', null, 'IFSP ', React.createElement('small', null, 'Câmpus Pirituba'))
            ),
            React.createElement('nav', null,
                React.createElement('ul', null,
                    React.createElement('li', null, React.createElement('a', { href: 'index.html' }, 'Principal')),
                    React.createElement('li', null, React.createElement('a', { href: 'cursos.html' }, 'Cursos')),
                    React.createElement('li', null, React.createElement('a', { href: 'sobre.html' }, 'Sobre')),
                    React.createElement('li', null, React.createElement('a', { href: 'eventos.html' }, 'Eventos')),
                    React.createElement('li', null, React.createElement('a', { href: 'contato.html' }, 'Contato')),
                    React.createElement('li', null, React.createElement('a', { href: 'login.html' }, 'Login'))
                )
            ),
            React.createElement('div', { className: 'menu-superior' },
                React.createElement('a', { href: 'https://www.instagram.com/ifspcampuspirituba/', target: '_blank', rel: 'noopener noreferrer' },
                    React.createElement('svg', { className: 'instagram-icon', viewBox: '0 0 24 24', xmlns: 'http://www.w3.org/2000/svg' },
                        React.createElement('path', { d: 'M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zM5.838 12a6.162 6.162 0 1112.324 0 6.162 6.162 0 01-12.324 0zM12 16a4 4 0 110-8 4 4 0 010 8zm4.965-10.405a1.44 1.44 0 112.881.001 1.44 1.44 0 01-2.881-.001z' })
                    ),
                    React.createElement('span', null, '@ifspcampuspirituba')
                )
            )
        ),
        
        // Main Content
        React.createElement('main', { className: 'conteudo-pagina' },
            React.createElement('h1', null, 'Sobre o IFSP'),
            
            // História Institucional do IFSP
            React.createElement('div', { className: 'info-box' },
                React.createElement('h2', null, 'O Instituto Federal de São Paulo'),
                React.createElement('p', null, 'O Instituto Federal de Educação, Ciência e Tecnologia de São Paulo – IFSP é uma autarquia federal de ensino.'),
                
                React.createElement('h3', null, 'Fundação e História'),
                React.createElement('p', null, 'Fundada em ', React.createElement('strong', null, '1909'), ', como ', React.createElement('strong', null, 'Escola de Aprendizes Artífices'), ', é reconhecida pela sociedade paulista por sua excelência no ensino público gratuito de qualidade.'),
                React.createElement('p', null, 'Durante sua história, recebeu, também, os nomes de ', React.createElement('strong', null, 'Escola Técnica Federal de São Paulo'), ' e ', React.createElement('strong', null, 'Centro Federal de Educação Tecnológica de São Paulo'), '. Com a transformação em Instituto, em ', React.createElement('strong', null, 'dezembro de 2008'), ', passou a ter relevância de universidade, destacando-se pela autonomia.'),
                
                React.createElement('h3', null, 'Distribuição de Vagas'),
                React.createElement('p', null, 'Com a mudança, o Instituto Federal de São Paulo passou a destinar ', React.createElement('strong', null, '50% das vagas'), ' para os cursos técnicos e, no mínimo, ', React.createElement('strong', null, '20% das vagas'), ' para os cursos de licenciatura, sobretudo nas áreas de Ciências e da Matemática. Complementarmente, continuará oferecendo cursos de formação inicial e continuada, tecnologias, engenharias e pós-graduação.'),
                
                React.createElement('h3', null, 'Ensino a Distância (EaD)'),
                React.createElement('p', null, 'Além dos cursos presenciais, o Instituto Federal de São Paulo oferece os cursos Técnicos em Administração e em Informática para Internet e, a partir de 2012, o superior de Formação de Professores na modalidade de ', React.createElement('strong', null, 'Ensino a Distância (EaD)'), '.'),
                
                React.createElement('h3', null, 'Dimensão do IFSP'),
                React.createElement('p', null, 'O IFSP é organizado em diversos câmpus e possui ', React.createElement('strong', null, 'mais de 40 mil alunos'), ' matriculados nas ', React.createElement('strong', null, '36 unidades'), ' distribuídas pelo estado de São Paulo.'),
                
                React.createElement('h3', null, 'Sede do IFSP'),
                React.createElement('p', null, 'Localizado em ', React.createElement('strong', null, 'Rua Pedro Vicente, 625 - Canindé - São Paulo - SP - Brasil - CEP: 01109-010'))
            ),
            
            // Câmpus Pirituba
            React.createElement('div', { className: 'info-box' },
                React.createElement('h2', null, 'Câmpus Pirituba'),
                React.createElement('h3', null, 'Nossa História'),
                React.createElement('p', null, 'O Câmpus Pirituba do Instituto Federal de São Paulo foi inaugurado em 2010, como parte do plano de expansão da Rede Federal de Educação Profissional e Tecnológica. Localizado na zona noroeste da cidade de São Paulo, o câmpus atende uma região com mais de 400 mil habitantes, oferecendo educação pública, gratuita e de qualidade.'),
                React.createElement('p', null, 'Desde sua fundação, o Câmpus Pirituba tem se consolidado como referência em educação profissional e tecnológica, formando milhares de profissionais que contribuem para o desenvolvimento da região e do país.')
            ),
            
            // Missão, Visão e Valores
            React.createElement('div', { className: 'info-box' },
                React.createElement('h2', null, 'Missão, Visão e Valores'),
                React.createElement('h3', null, 'Missão'),
                React.createElement('p', null, 'Ofertar educação profissional e tecnológica de excelência, contribuindo para a formação integral do cidadão e para o desenvolvimento sustentável da região de Pirituba e entorno.'),
                React.createElement('h3', null, 'Visão'),
                React.createElement('p', null, 'Ser reconhecido como centro de referência em educação profissional e tecnológica, inovação e extensão, integrado às demandas da comunidade e do mundo do trabalho.'),
                React.createElement('h3', null, 'Valores'),
                React.createElement('ul', { className: 'lista-customizada' },
                    React.createElement('li', null, React.createElement('strong', null, 'Compromisso com a qualidade:'), ' Busca contínua pela excelência no ensino, pesquisa e extensão'),
                    React.createElement('li', null, React.createElement('strong', null, 'Ética e transparência:'), ' Atuação pautada pela honestidade e clareza nas relações'),
                    React.createElement('li', null, React.createElement('strong', null, 'Inovação e sustentabilidade:'), ' Fomento à criatividade e respeito ao meio ambiente'),
                    React.createElement('li', null, React.createElement('strong', null, 'Inclusão e diversidade:'), ' Respeito às diferenças e promoção da igualdade de oportunidades'),
                    React.createElement('li', null, React.createElement('strong', null, 'Integração com a comunidade:'), ' Diálogo permanente com a sociedade e setores produtivos')
                )
            ),
            
            // Infraestrutura
            React.createElement('div', { className: 'info-box' },
                React.createElement('h2', null, 'Infraestrutura'),
                React.createElement('p', null, 'O Câmpus Pirituba conta com uma infraestrutura moderna e adequada para oferecer ensino de qualidade:'),
                React.createElement('h3', null, 'Salas de Aula'),
                React.createElement('ul', { className: 'lista-customizada' },
                    React.createElement('li', null, '12 salas de aula convencionais, todas equipadas com projetores multimídia'),
                    React.createElement('li', null, '2 salas ambiente para metodologias ativas'),
                    React.createElement('li', null, 'Climatização em todos os ambientes')
                ),
                React.createElement('h3', null, 'Laboratórios'),
                React.createElement('ul', { className: 'lista-customizada' },
                    React.createElement('li', null, '6 laboratórios de informática com softwares atualizados'),
                    React.createElement('li', null, '2 laboratórios de física e química'),
                    React.createElement('li', null, '1 laboratório de eletrônica'),
                    React.createElement('li', null, '1 laboratório de práticas de gestão'),
                    React.createElement('li', null, '1 laboratório de línguas')
                ),
                React.createElement('h3', null, 'Biblioteca'),
                React.createElement('ul', { className: 'lista-customizada' },
                    React.createElement('li', null, 'Acervo com mais de 12.000 exemplares entre livros, periódicos e materiais multimídia'),
                    React.createElement('li', null, 'Salas de estudo individual e em grupo'),
                    React.createElement('li', null, 'Acesso à internet e bases de dados científicas'),
                    React.createElement('li', null, 'Integração com a biblioteca digital')
                ),
                React.createElement('h3', null, 'Outros Espaços'),
                React.createElement('ul', { className: 'lista-customizada' },
                    React.createElement('li', null, 'Auditório com capacidade para 150 pessoas'),
                    React.createElement('li', null, 'Quadra poliesportiva coberta'),
                    React.createElement('li', null, 'Refeitório e cantina'),
                    React.createElement('li', null, 'Estacionamento'),
                    React.createElement('li', null, 'Área de convivência')
                )
            ),
            
            // Cursos Oferecidos
            React.createElement('div', { className: 'info-box' },
                React.createElement('h2', null, 'Cursos Oferecidos'),
                React.createElement('p', null, 'Atualmente, o Câmpus Pirituba oferece as seguintes opções de cursos:'),
                React.createElement('h3', null, 'Ensino Superior'),
                React.createElement('ul', { className: 'lista-customizada' },
                    React.createElement('li', null, 'Tecnologia em Análise e Desenvolvimento de Sistemas'),
                    React.createElement('li', null, 'Bacharelado em Engenharia de Produção'),
                    React.createElement('li', null, 'Tecnologia em Gestão da Tecnologia da Informação'),
                    React.createElement('li', null, 'Licenciatura em Letras - Português/Inglês'),
                    React.createElement('li', null, 'Tecnologia em Gestão Pública')
                ),
                React.createElement('h3', null, 'Cursos Técnicos'),
                React.createElement('ul', { className: 'lista-customizada' },
                    React.createElement('li', null, 'Técnico em Informática (concomitante/subsequente)'),
                    React.createElement('li', null, 'Técnico em Administração (concomitante/subsequente)'),
                    React.createElement('li', null, 'Técnico em Eletrônica (concomitante/subsequente)')
                ),
                React.createElement('h3', null, 'Formação Inicial e Continuada (FIC)'),
                React.createElement('ul', { className: 'lista-customizada' },
                    React.createElement('li', null, 'Programação Básica em Python'),
                    React.createElement('li', null, 'Inglês Básico'),
                    React.createElement('li', null, 'Assistente Administrativo'),
                    React.createElement('li', null, 'Gestão de Pequenos Negócios')
                )
            ),
            
            // Números do Câmpus
            React.createElement('div', { className: 'info-box' },
                React.createElement('h2', null, 'Números do Câmpus Pirituba'),
                React.createElement('table', null,
                    React.createElement('thead', null,
                        React.createElement('tr', null,
                            React.createElement('th', null, 'Indicador'),
                            React.createElement('th', null, 'Quantidade')
                        )
                    ),
                    React.createElement('tbody', null,
                        React.createElement('tr', null, React.createElement('td', null, 'Alunos matriculados'), React.createElement('td', null, '1.850')),
                        React.createElement('tr', null, React.createElement('td', null, 'Docentes'), React.createElement('td', null, '85')),
                        React.createElement('tr', null, React.createElement('td', null, 'Técnicos administrativos'), React.createElement('td', null, '42')),
                        React.createElement('tr', null, React.createElement('td', null, 'Cursos superiores'), React.createElement('td', null, '5')),
                        React.createElement('tr', null, React.createElement('td', null, 'Cursos técnicos'), React.createElement('td', null, '3')),
                        React.createElement('tr', null, React.createElement('td', null, 'Laboratórios'), React.createElement('td', null, '12')),
                        React.createElement('tr', null, React.createElement('td', null, 'Projetos de pesquisa'), React.createElement('td', null, '25')),
                        React.createElement('tr', null, React.createElement('td', null, 'Projetos de extensão'), React.createElement('td', null, '18'))
                    )
                )
            ),
            
            // Contato e Localização
            React.createElement('div', { className: 'info-box' },
                React.createElement('h2', null, 'Contato e Localização'),
                React.createElement('h3', null, 'Endereço'),
                React.createElement('p', null, 'Av. Mutinga, 951 - Jardim Santo Elias', React.createElement('br', null), 'São Paulo/SP - CEP: 05110-000'),
                React.createElement('h3', null, 'Telefones'),
                React.createElement('p', null, 
                    React.createElement('strong', null, 'Recepção:'), ' (011) 2504-0100', React.createElement('br', null),
                    React.createElement('strong', null, 'Secretaria Acadêmica:'), ' (011) 2504-0101', React.createElement('br', null),
                    React.createElement('strong', null, 'Biblioteca:'), ' (011) 2504-0102'
                ),
                React.createElement('h3', null, 'E-mail'),
                React.createElement('p', null,
                    React.createElement('strong', null, 'Geral:'), ' pirituba@ifsp.edu.br', React.createElement('br', null),
                    React.createElement('strong', null, 'Secretaria:'), ' secretaria.prt@ifsp.edu.br', React.createElement('br', null),
                    React.createElement('strong', null, 'Biblioteca:'), ' biblioteca.prt@ifsp.edu.br'
                ),
                React.createElement('h3', null, 'Horário de Funcionamento'),
                React.createElement('ul', { className: 'lista-customizada' },
                    React.createElement('li', null, React.createElement('strong', null, 'Segunda a Sexta:'), ' 8h às 22h'),
                    React.createElement('li', null, React.createElement('strong', null, 'Sábado:'), ' 8h às 12h (atendimento restrito)')
                )
            ),
            
            // Mapa
            React.createElement('div', { className: 'info-box' },
                React.createElement('h2', null, 'Localização'),
                React.createElement('img', { src: 'img/mapa.png', alt: 'Mapa do Câmpus Pirituba', style: { width: '100%', borderRadius: '8px' } }),
                React.createElement('p', { style: { textAlign: 'center', marginTop: '1rem' } }, 'O Câmpus está localizado próximo à estação Pirituba da CPTM e conta com fácil acesso por ônibus.')
            ),
            
            // Como Chegar
            React.createElement('div', { className: 'info-box' },
                React.createElement('h2', null, 'Como Chegar'),
                React.createElement('h3', null, 'De trem (CPTM)'),
                React.createElement('ul', { className: 'lista-customizada' },
                    React.createElement('li', null, 'Linha 7-Rubi: Estação Pirituba'),
                    React.createElement('li', null, 'Ao sair da estação, caminhe cerca de 10 minutos pela Av. Mutinga')
                ),
                React.createElement('h3', null, 'De ônibus'),
                React.createElement('ul', { className: 'lista-customizada' },
                    React.createElement('li', null, 'Linhas: 178A, 178T, 8012-10, 8545-10'),
                    React.createElement('li', null, 'Desembarque na Av. Mutinga, próximo ao número 951')
                ),
                React.createElement('h3', null, 'De carro'),
                React.createElement('ul', { className: 'lista-customizada' },
                    React.createElement('li', null, 'Acesso pela Av. Mutinga, sentido bairro'),
                    React.createElement('li', null, 'Estacionamento disponível no local')
                )
            ),
            
            // Áudio
            React.createElement('h2', null, 'Conheça mais sobre o Câmpus Pirituba'),
            React.createElement('audio', { controls: true },
                React.createElement('source', { src: 'audio/sobre-ifsp.mp3', type: 'audio/mpeg' }),
                'Seu navegador não suporta o elemento de áudio.'
            )
        ),
        
        // Botão Voltar ao Topo
        React.createElement('a', { href: '#', className: 'btn-topo', title: 'Voltar ao topo' },
            React.createElement('svg', { viewBox: '0 0 24 24', xmlns: 'http://www.w3.org/2000/svg' },
                React.createElement('path', { d: 'M12 4l-8 8h6v8h4v-8h6z' })
            )
        ),
        
        // Footer
        React.createElement('footer', null,
            React.createElement('p', null, 'IFSP - Câmpus Pirituba - Av. Mutinga, 951 - Jardim Santo Elias - CEP: 05110-000 - São Paulo/SP'),
            React.createElement('p', null, 'Contato: (011) 2504-0100'),
            React.createElement('p', { style: { marginTop: '1rem', fontSize: '0.9rem' } }, '© 2024 Instituto Federal de São Paulo - Todos os direitos reservados')
        )
    );
};

// Renderiza o componente quando o DOM estiver pronto
document.addEventListener('DOMContentLoaded', () => {
    const rootElement = document.getElementById('root');
    if (rootElement) {
        const root = ReactDOM.createRoot(rootElement);
        root.render(React.createElement(Sobre));
    }
});