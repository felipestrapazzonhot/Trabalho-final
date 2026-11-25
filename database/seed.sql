PRAGMA foreign_keys = ON;

-- Inserindo usuários de teste
-- (As strings abaixo simulam hashes bcrypt de senhas)
INSERT INTO usuarios (nome, email, senha_hash) VALUES 
('Lucas Andrade', 'lucas.andrade@techmail.com', '$2b$10$EixZaYVK1fsbw1ZfbX3OXePaWxn96p36WQoeG6Lruj3vjPGga31lW'),
('Mariana Costa', 'mariana.costa@inovadev.com.br', '$2b$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi'),
('Rafael Mendes', 'rafael@nexustech.io', '$2b$10$TKh8H1.PfQx37YgCzwiKb.KjNyWgaHb9cbcoQgdIVFlYg7B77UdFm');

-- Inserindo empresas vinculadas aos usuários acima (usuario_id 1, 2 e 3)
INSERT INTO empresas (
    usuario_id, 
    nome, 
    descricao, 
    categoria, 
    servicos, 
    telefone, 
    email, 
    website, 
    logo_url
) VALUES 
(
    1,
    'Vortex Web Studio',
    'Agência especializada na criação de aplicações web modernas, lojas virtuais de alta conversão e sistemas SaaS sob medida.',
    'Desenvolvimento Web',
    '["Sites Institucionais", "E-commerce", "Sistemas SaaS", "UI/UX Design"]',
    '(49) 99123-4567',
    'contato@vortexweb.com.br',
    'https://vortexweb.com.br',
    'https://placehold.co'
),
(
    1,
    'AutoFlow Soluções Inteligentes',
    'Automatizamos processos repetitivos e atendimento ao cliente utilizando inteligência artificial, chatbots e integrações via API.',
    'Automação e IA',
    '["Chatbots com IA", "Automação de WhatsApp", "Integração de Sistemas (n8n/Zapier)", "RPA"]',
    '(49) 99876-5432',
    'suporte@autoflow.io',
    'https://autoflow.io',
    'https://placehold.co'
),
(
    2,
    'PulseGrowth Digital',
    'Assessoria de marketing digital focada em performance, tráfego pago e posicionamento estratégico para empresas de tecnologia e startups.',
    'Marketing Digital',
    '["Gestão de Tráfego Pago", "SEO Técnico", "Inbound Marketing", "Branding Tech"]',
    '(48) 98811-2233',
    'oi@pulsegrowth.com.br',
    'https://pulsegrowth.com.br',
    'https://placehold.co'
),
(
    3,
    'ShieldCore Cibersegurança',
    'Consultoria em segurança da informação, testes de invasão (Pentest) e adequação completa à LGPD para infraestruturas em nuvem.',
    'Cibersegurança e Cloud',
    '["Pentest", "Consultoria LGPD", "Arquitetura AWS/Azure", "Monitoramento 24/7"]',
    '(11) 97744-5566',
    'seguranca@shieldcore.tech',
    'https://shieldcore.tech',
    'https://placehold.co'
);
