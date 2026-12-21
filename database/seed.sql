-- LIVE Idiomas seed data. Safe to run again.

INSERT INTO site_content(content_key,content_value) VALUES('hero_title','"Use o inglês para ampliar sua presença no mundo"') ON DUPLICATE KEY UPDATE content_value=VALUES(content_value);
INSERT INTO site_content(content_key,content_value) VALUES('hero_text','"Na LIVE Idiomas, você desenvolve inglês para agir, se conectar e conquistar oportunidades, não apenas para estudar."') ON DUPLICATE KEY UPDATE content_value=VALUES(content_value);
INSERT INTO site_content(content_key,content_value) VALUES('hero_image','"/images/hero-desktop.png"') ON DUPLICATE KEY UPDATE content_value=VALUES(content_value);
INSERT INTO site_content(content_key,content_value) VALUES('whatsapp','"https://wa.me/5561983113011"') ON DUPLICATE KEY UPDATE content_value=VALUES(content_value);
INSERT INTO site_content(content_key,content_value) VALUES('whatsapp_label','"WhatsApp: 61 9 8311.3011"') ON DUPLICATE KEY UPDATE content_value=VALUES(content_value);
INSERT INTO site_content(content_key,content_value) VALUES('email','"contato@liveidiomas.com.br"') ON DUPLICATE KEY UPDATE content_value=VALUES(content_value);
INSERT INTO site_content(content_key,content_value) VALUES('instagram','"https://instagram.com/liveidiomas"') ON DUPLICATE KEY UPDATE content_value=VALUES(content_value);
INSERT INTO site_content(content_key,content_value) VALUES('footer_text','"Escola 100% online"') ON DUPLICATE KEY UPDATE content_value=VALUES(content_value);
INSERT INTO site_content(content_key,content_value) VALUES('footer_cta','"Pronto para começar?"') ON DUPLICATE KEY UPDATE content_value=VALUES(content_value);
INSERT INTO site_content(content_key,content_value) VALUES('newsletter_title','"Assine a newsletter"') ON DUPLICATE KEY UPDATE content_value=VALUES(content_value);
INSERT INTO site_content(content_key,content_value) VALUES('newsletter_text','"Dicas de inglês e novidades da LIVE, uma vez por semana."') ON DUPLICATE KEY UPDATE content_value=VALUES(content_value);

INSERT INTO blog_posts(slug,title,excerpt,body,image,author,published_at,is_published) VALUES('n3-o-professor-no-aprendizado-de-idiomas','Nº 3 – O Papel do Professor no Aprendizado Personalizado de Idiomas','Quando se trata de aprender um idioma, cada aluno possui uma jornada única, com necessidades, interesses e dificuldades próprias. Por isso, na LIVE Idiomas, o','Quando se trata de aprender um idioma, cada aluno possui uma jornada única, com necessidades, interesses e dificuldades próprias. Por isso, na LIVE Idiomas, o papel do professor vai além de apenas transmitir conteúdo. Ele atua como um guia, oferecendo um acompanhamento personalizado que respeita o ritmo e o estilo de aprendizado de cada aluno. Ao criar um ambiente de confiança para arriscar e interagir, o professor facilita o desenvolvimento das habilidades necessárias, tornando o processo de aprendizado mais eficiente e prazeroso.

O acompanhamento personalizado permite que o professor entenda as expectativas e os objetivos de cada aluno, adaptando as aulas para que atendam às suas necessidades. Na LIVE Idiomas, os professores conhecem bem as metas individuais de cada estudante e adaptam o conteúdo e as atividades para garantir que o aprendizado seja prático e relevante. Esse compromisso faz com que o aluno se sinta valorizado, motivado e, sobretudo, seguro para se expressar em um novo idioma, sabendo que está em um ambiente de suporte e crescimento constante.

Além de adaptar o conteúdo, o professor também é responsável por fornecer feedbacks construtivos e direcionados. Essa orientação é essencial para que o aluno possa corrigir erros, aprimorar suas habilidades e ganhar confiança ao se comunicar. Na LIVE Idiomas os professores corrigem no tempo certo, isto é, depois da interação, e encorajam a prática constante. Essa abordagem promove um ambiente onde o erro é visto como uma oportunidade de crescimento, o que faz com que o aluno se sinta confortável para tentar, errar e melhorar continuamente.

Por fim, o professor desempenha um papel crucial no desenvolvimento da autonomia do aluno. Na LIVE Idiomas, o professor encoraja o aluno a se expressar e a experimentar o idioma em contextos reais, promovendo o uso prático e independente da língua. Esse estímulo ajuda o aluno a construir uma relação de confiança com o idioma, sentindo-se preparado para se comunicar fora da sala de aula. Ao equilibrar orientação e liberdade, o professor transforma a experiência de aprendizado em um processo onde o aluno se torna protagonista da sua própria evolução, alcançando a fluência de maneira natural e motivadora.

Aprender um idioma é muito mais do que estudar palavras, regras gramaticais ou listas de vocabulário. É mergulhar em uma cultura, entender os costumes de seus falantes e se familiarizar com a forma como as pessoas vivem, pensam e se expressam. Na LIVE Idiomas, acreditamos

Aprender um novo idioma pode ser um grande desafio, especialmente quando a abordagem se concentra exclusivamente na memorização de regras e vocabulário isolado. A imersão controlada, uma metodologia adotada pela LIVE Idiomas, permite que o aluno aprenda o idioma de forma prática e contextualizada desde

Quando se trata de aprender um idioma, cada aluno possui uma jornada única, com necessidades, interesses e dificuldades próprias. Por isso, na LIVE Idiomas, o papel do professor vai além de apenas transmitir conteúdo. Ele atua como um guia, oferecendo um acompanhamento personalizado que respeita

Aprenda Português no Brasil com um método focado em conversação, cultura e situações reais do dia a dia. Curso ideal para estrangeiros, expatriados e diplomatas que desejam falar com confiança. Matrículas abertas.

Learn Portuguese in Brazil with a conversation-focused method that integrates culture and real daily situations. Ideal course for foreigners, expats, and diplomats who want to speak confidently. Enroll today.','/images/blog/teacher.jpg','Alexandre','2024-11-08',1) ON DUPLICATE KEY UPDATE title=VALUES(title),excerpt=VALUES(excerpt),body=VALUES(body),image=VALUES(image),author=VALUES(author),published_at=VALUES(published_at),is_published=1;
INSERT INTO blog_posts(slug,title,excerpt,body,image,author,published_at,is_published) VALUES('aprender-um-idioma-e-muito-mais-que-estudar-a-experiencia-cultural-e-imersiva','Aprender um Idioma é Muito Mais que Estudar: A Experiência Cultural e Imersiva','Aprender um idioma é muito mais do que estudar palavras, regras gramaticais ou listas de vocabulário. É mergulhar em uma cultura, entender os costumes de seus','Aprender um idioma é muito mais do que estudar palavras, regras gramaticais ou listas de vocabulário. É mergulhar em uma cultura, entender os costumes de seus falantes e se familiarizar com a forma como as pessoas vivem, pensam e se expressam. Na LIVE Idiomas, acreditamos que o aprendizado de um idioma deve proporcionar uma experiência rica e imersiva, onde o aluno não apenas adquire conhecimento técnico, mas se conecta com a língua de maneira emocional e cultural. Essa visão transforma o aprendizado em algo profundo e significativo, permitindo que o aluno tenha uma experiência mais completa e engajada.

Nossa abordagem na LIVE é baseada na imersão controlada, uma metodologia que valoriza a interação do aluno com o idioma em situações reais e práticas desde o início das aulas. Em vez de apenas memorizar regras e palavras, os alunos são incentivados a se comunicar, usando a língua de forma natural, exatamente como fariam em um país onde o idioma é falado. Esse processo, além de motivar o estudante, aumenta sua confiança, pois ele passa a perceber o idioma como uma ferramenta funcional, capaz de abrir portas e criar novas conexões. Aprender um idioma se torna, assim, uma oportunidade de interação e descoberta.

Além da imersão controlada, a LIVE Idiomas valoriza a prática da conversação, pois é ela que permite ao aluno aplicar o conhecimento em tempo real e experimentar o que é pensar em uma nova língua. Desde a primeira aula, o aluno pratica a conversação com orientações e suporte do professor, que o ajuda a expressar seus pensamentos e ideias de forma clara e eficaz. Isso significa que o aprendizado de um idioma deixa de ser algo isolado e mecânico, e passa a ser uma vivência enriquecedora e dinâmica. A prática constante e guiada da conversação permite que o aluno desenvolva suas habilidades de forma prática, rápida e natural.

Na LIVE Idiomas, o aprendizado de idiomas é uma ponte para a compreensão cultural e uma conexão com o mundo. Acreditamos que, ao experimentar a cultura e a língua simultaneamente, o aluno desenvolve uma relação mais profunda e autêntica com o idioma, tornando-se capaz de se expressar com naturalidade e empatia. Essa abordagem permite que o aprendizado vá além do ambiente de sala de aula, pois os alunos se sentem preparados para aplicar o que aprenderam em situações reais e significativas. Mais do que aulas de língua, proporcionamos uma experiência completa que permite ao aluno viver o idioma e expandir seus horizontes culturais e pessoais.

Aprender um idioma é muito mais do que estudar palavras, regras gramaticais ou listas de vocabulário. É mergulhar em uma cultura, entender os costumes de seus falantes e se familiarizar com a forma como as pessoas vivem, pensam e se expressam. Na LIVE Idiomas, acreditamos

Aprender um novo idioma pode ser um grande desafio, especialmente quando a abordagem se concentra exclusivamente na memorização de regras e vocabulário isolado. A imersão controlada, uma metodologia adotada pela LIVE Idiomas, permite que o aluno aprenda o idioma de forma prática e contextualizada desde

Quando se trata de aprender um idioma, cada aluno possui uma jornada única, com necessidades, interesses e dificuldades próprias. Por isso, na LIVE Idiomas, o papel do professor vai além de apenas transmitir conteúdo. Ele atua como um guia, oferecendo um acompanhamento personalizado que respeita

Aprenda Português no Brasil com um método focado em conversação, cultura e situações reais do dia a dia. Curso ideal para estrangeiros, expatriados e diplomatas que desejam falar com confiança. Matrículas abertas.

Learn Portuguese in Brazil with a conversation-focused method that integrates culture and real daily situations. Ideal course for foreigners, expats, and diplomats who want to speak confidently. Enroll today.','/images/blog/culture.jpg','Alexandre',NULL,1) ON DUPLICATE KEY UPDATE title=VALUES(title),excerpt=VALUES(excerpt),body=VALUES(body),image=VALUES(image),author=VALUES(author),published_at=VALUES(published_at),is_published=1;
INSERT INTO blog_posts(slug,title,excerpt,body,image,author,published_at,is_published) VALUES('a-importancia-da-imersao-controlada-no-aprendizado-de-idiomas','A Importância da Imersão Controlada no Aprendizado de Idiomas','Aprender um novo idioma pode ser um grande desafio, especialmente quando a abordagem se concentra exclusivamente na memorização de regras e vocabulário','Aprender um novo idioma pode ser um grande desafio, especialmente quando a abordagem se concentra exclusivamente na memorização de regras e vocabulário isolado. A imersão controlada, uma metodologia adotada pela LIVE Idiomas, permite que o aluno aprenda o idioma de forma prática e contextualizada desde o primeiro dia. Ao invés de decorar termos e estruturas gramaticais, o aluno passa a interagir com o idioma em situações reais, o que facilita o aprendizado e promove uma experiência mais rica e significativa. Essa metodologia transforma a forma como o estudante se relaciona com a língua e o ajuda a se comunicar com mais confiança e naturalidade.

Na imersão controlada, o aluno é incentivado a utilizar o idioma em atividades práticas e dinâmicas que simulam situações do cotidiano, seja por meio de conversas guiadas, jogos ou interações em grupo. Com o apoio dos professores da LIVE, que orientam e corrigem de maneira sutil e eficiente, o aluno aprende a lidar com o idioma de forma funcional, em um ambiente controlado que facilita o aprendizado. Esse método evita que o aluno se sinta sobrecarregado ou inseguro, pois ele conta com a orientação do professor e a prática constante que o fazem se sentir confortável e preparado para se expressar.

Outro benefício da imersão controlada é a possibilidade de o aluno aprender o idioma conforme o uso real dele, explorando situações que realmente vivenciará no dia a dia. Ao ser exposto a contextos reais de uso, ele desenvolve habilidades essenciais, como a escuta ativa e a fluência, e ganha familiaridade com a estrutura da língua. Essa prática permite que o aluno aprenda o idioma de maneira orgânica, internalizando o vocabulário e as regras gramaticais de forma natural e progressiva, sem precisar se apoiar unicamente na repetição e na memorização. Assim, ele se sente mais confiante para utilizar o idioma de forma autêntica e fluida.

Na LIVE Idiomas, a imersão controlada vai além de uma técnica de ensino; é uma filosofia que proporciona ao aluno uma experiência de aprendizado completa. Ao participar de situações interativas e dinâmicas, o aluno desenvolve uma relação mais próxima com o idioma e se sente motivado a aplicá-lo em diversas situações da vida real. Isso torna o aprendizado muito mais efetivo e prazeroso, criando um ambiente onde o aluno não apenas aprende, mas vivencia o idioma. A imersão controlada é, assim, uma abordagem que transforma a experiência de aprendizado, tornando o caminho para a fluência mais natural e gratificante.

Aprender um idioma é muito mais do que estudar palavras, regras gramaticais ou listas de vocabulário. É mergulhar em uma cultura, entender os costumes de seus falantes e se familiarizar com a forma como as pessoas vivem, pensam e se expressam. Na LIVE Idiomas, acreditamos

Aprender um novo idioma pode ser um grande desafio, especialmente quando a abordagem se concentra exclusivamente na memorização de regras e vocabulário isolado. A imersão controlada, uma metodologia adotada pela LIVE Idiomas, permite que o aluno aprenda o idioma de forma prática e contextualizada desde

Quando se trata de aprender um idioma, cada aluno possui uma jornada única, com necessidades, interesses e dificuldades próprias. Por isso, na LIVE Idiomas, o papel do professor vai além de apenas transmitir conteúdo. Ele atua como um guia, oferecendo um acompanhamento personalizado que respeita

Aprenda Português no Brasil com um método focado em conversação, cultura e situações reais do dia a dia. Curso ideal para estrangeiros, expatriados e diplomatas que desejam falar com confiança. Matrículas abertas.

Learn Portuguese in Brazil with a conversation-focused method that integrates culture and real daily situations. Ideal course for foreigners, expats, and diplomats who want to speak confidently. Enroll today.','/images/blog/immersion.jpg','Alexandre',NULL,1) ON DUPLICATE KEY UPDATE title=VALUES(title),excerpt=VALUES(excerpt),body=VALUES(body),image=VALUES(image),author=VALUES(author),published_at=VALUES(published_at),is_published=1;
INSERT INTO blog_posts(slug,title,excerpt,body,image,author,published_at,is_published) VALUES('curso-portugues-como-comunicar','Curso de Português para Estrangeiros: Como Aprender Português no Brasil e se Comunicar com Naturalidade','Aprenda Português no Brasil com um método focado em conversação, cultura e situações reais do dia a dia. Curso ideal para estrangeiros, expatriados e diplomatas que desejam falar com confiança. Matrículas abertas.','Aprender português no Brasil é mais do que estudar um novo idioma — é abrir portas para trabalhar melhor, entender as pessoas, participar da cultura local e viver experiências que não acontecem sem comunicação. Na LIVE Idiomas, recebemos alunos de diversas nacionalidades: diplomatas, profissionais expatriados, estudantes e famílias que decidiram morar no Brasil. Todos têm o mesmo objetivo: falar português com confiança, naturalidade e sem medo de errar.

Ao longo dos últimos anos, percebemos que a maior dificuldade de um estrangeiro não está na gramática, mas na comunicação prática: pedir algo, participar de reuniões, conversar com colegas, compreender expressões e viver o cotidiano sem depender de terceiros. É exatamente por isso que criamos nosso Curso de Português para Estrangeiros com foco total em prática.

Nosso método de imersão controlada coloca você para falar português desde o início. Em cada aula você participa de diálogos reais, simulações de rotina, apresentações e interações que acontecem na vida prática. Esse é o maior diferencial para quem deseja evoluir rápido.

Nossas aulas são alinhadas às situações reais mais importantes para estrangeiros:

mercado, transporte, restaurantes

Nada de conteúdos distantes ou teóricos demais. Você aprende o que realmente vai usar.

Aprender português no Brasil exige entender muito mais do que vocabulário. Por isso, nossos professores introduzem:

gírias e variações regionais

comportamento do brasileiro

costumes e códigos culturais

Isso ajuda o aluno a se sentir mais seguro, mais integrado e mais conectado ao país.

O curso inclui atividades com brasileiros e estrangeiros fluentes — o que acelera a fluência, reduz o bloqueio de fala e torna o aprendizado espontâneo.

O Curso de Português para Estrangeiros da LIVE Idiomas é ideal para:

🟢 Profissionais expatriados 🟢 Diplomatas e representantes internacionais 🟢 Estudantes estrangeiros 🟢 Pessoas que vieram morar no Brasil 🟢 Estrangeiros que desejam se comunicar melhor para trabalhar, viajar ou viver o país

Se o seu objetivo é falar com naturalidade, este curso foi feito para você.

✔️ Perdem o medo de falar ✔️ Avançam rapidamente em conversação ✔️ Compreendem melhor o que ouvem ✔️ Se conectam à cultura brasileira ✔️ Sentem-se mais seguros no trabalho e no dia a dia ✔️ Conseguem resolver tarefas sem depender de terceiros

Os resultados aparecem porque o método é prático, adaptado e totalmente voltado para as necessidades reais do aluno estrangeiro.

Fale com nossa equipe e receba uma orientação personalizada de acordo com seu nível e sua necessidade.

👉 Clique aqui para falar no WhatsApp: https://wa.me/556183113011

Aprender um idioma é muito mais do que estudar palavras, regras gramaticais ou listas de vocabulário. É mergulhar em uma cultura, entender os costumes de seus falantes e se familiarizar com a forma como as pessoas vivem, pensam e se expressam. Na LIVE Idiomas, acreditamos

Aprender um novo idioma pode ser um grande desafio, especialmente quando a abordagem se concentra exclusivamente na memorização de regras e vocabulário isolado. A imersão controlada, uma metodologia adotada pela LIVE Idiomas, permite que o aluno aprenda o idioma de forma prática e contextualizada desde

Quando se trata de aprender um idioma, cada aluno possui uma jornada única, com necessidades, interesses e dificuldades próprias. Por isso, na LIVE Idiomas, o papel do professor vai além de apenas transmitir conteúdo. Ele atua como um guia, oferecendo um acompanhamento personalizado que respeita

Aprenda Português no Brasil com um método focado em conversação, cultura e situações reais do dia a dia. Curso ideal para estrangeiros, expatriados e diplomatas que desejam falar com confiança. Matrículas abertas.

Learn Portuguese in Brazil with a conversation-focused method that integrates culture and real daily situations. Ideal course for foreigners, expats, and diplomats who want to speak confidently. Enroll today.','/images/blog/brazil.jpg','Alexandre','2025-11-27',1) ON DUPLICATE KEY UPDATE title=VALUES(title),excerpt=VALUES(excerpt),body=VALUES(body),image=VALUES(image),author=VALUES(author),published_at=VALUES(published_at),is_published=1;
INSERT INTO blog_posts(slug,title,excerpt,body,image,author,published_at,is_published) VALUES('portuguese-foreigners-how-learn','Portuguese for Foreigners: Learn to Communicate Naturally in Brazil','Learn Portuguese in Brazil with a conversation-focused method that integrates culture and real daily situations. Ideal course for foreigners, expats, and diplomats who want to speak confidently. Enroll today.','Learning Portuguese in Brazil is more than studying a new language — it is your gateway to living confidently, connecting with people, and navigating daily life with ease. For many foreigners, especially expats, diplomats, international students, and families relocating to Brazil, Portuguese becomes essential not only for practical communication but also for cultural integration.

At LIVE Idiomas, we welcome students from all over the world who share the same goal: to learn Portuguese naturally, develop real fluency, and communicate without fear. Whether you are preparing for work meetings, building a new social life, or simply trying to understand everyday conversations, speaking Portuguese opens doors that would otherwise remain closed.

What most foreigners quickly discover is that grammar is not the real obstacle. The challenge lies in communication — understanding fast speech, participating in conversations, expressing needs clearly, and dealing with real situations such as transportation, restaurants, workplace communication, and social interactions. That is why our Portuguese for Foreigners Course focuses on practical, real-life language use, not memorization.

Many language programs spend months on grammar before allowing students to speak. Our method is the opposite. Using a controlled-immersion approach, we make you speak Portuguese from your very first class.

guided conversation practice

everyday scenarios you will actually face in Brazil

structured speaking moments that build confidence

By practicing Portuguese immediately, you progress faster and reduce the fear of speaking — one of the biggest challenges for foreigners living in Brazil.

This course is designed for people who need Portuguese to live and work in Brazil, not for abstract or academic study. All lessons are based on real contexts, including:

workplace communication and professional interactions

presentations and meetings

restaurants, transportation, shopping, and services

medical appointments and emergencies

social gatherings and informal conversations

You learn exactly what you will use in daily life — nothing excessive or unnecessary. This practical focus makes the learning process more efficient, especially for busy professionals and families.

Learning Brazilian Portuguese means learning culture. Vocabulary alone will not help you understand humor, social norms, tone, or everyday habits.

That’s why our course includes:

natural expressions used in real conversations

slang and common informal language

regional variations of Brazilian Portuguese

social etiquette and behavior patterns

cultural insights that help you avoid misunderstandings

Foreigners often say this cultural layer is what helped them feel more at home in Brazil.

To learn Portuguese confidently, you need exposure to real speech — different accents, different speaking speeds, and different communication styles.

Our program offers practice with Brazilians and fluent foreigners, giving you:

more natural conversation flow

better listening comprehension

reduced anxiety when speaking in public

quicker adaptation to real-life communication

This interaction greatly accelerates fluency, especially for newcomers.

Our Portuguese for Foreigners program is ideal for:

🔵 Expats working or living in Brazil 🔵 Diplomats and embassy staff 🔵 International students in Brazilian universities 🔵 Families relocating to Brazil 🔵 Professionals in multinational companies 🔵 Anyone seeking real, confident Portuguese communication

If your goal is to speak Portuguese naturally, this course is designed for you.

Students at LIVE Idiomas commonly achieve:

✔️ A significant reduction in the fear of speaking ✔️ Clear improvement in communication and fluency ✔️ Better understanding of spoken Portuguese in fast conversations ✔️ Faster adaptation to Brazilian culture ✔️ More confidence in both social and professional settings

Our method helps you progress quickly using real-life situations, active conversation, and consistent immersion.

Learning Portuguese in Brazil can transform your experience — both personally and professionally. If you want a personalized plan that matches your goals, background, and daily routine, our team is ready to help.

👉 Click here to talk on WhatsApp:

Aprender um idioma é muito mais do que estudar palavras, regras gramaticais ou listas de vocabulário. É mergulhar em uma cultura, entender os costumes de seus falantes e se familiarizar com a forma como as pessoas vivem, pensam e se expressam. Na LIVE Idiomas, acreditamos

Aprender um novo idioma pode ser um grande desafio, especialmente quando a abordagem se concentra exclusivamente na memorização de regras e vocabulário isolado. A imersão controlada, uma metodologia adotada pela LIVE Idiomas, permite que o aluno aprenda o idioma de forma prática e contextualizada desde

Quando se trata de aprender um idioma, cada aluno possui uma jornada única, com necessidades, interesses e dificuldades próprias. Por isso, na LIVE Idiomas, o papel do professor vai além de apenas transmitir conteúdo. Ele atua como um guia, oferecendo um acompanhamento personalizado que respeita

Aprenda Português no Brasil com um método focado em conversação, cultura e situações reais do dia a dia. Curso ideal para estrangeiros, expatriados e diplomatas que desejam falar com confiança. Matrículas abertas.

Learn Portuguese in Brazil with a conversation-focused method that integrates culture and real daily situations. Ideal course for foreigners, expats, and diplomats who want to speak confidently. Enroll today.','/images/blog/portuguese.jpg','Alexandre','2025-11-27',1) ON DUPLICATE KEY UPDATE title=VALUES(title),excerpt=VALUES(excerpt),body=VALUES(body),image=VALUES(image),author=VALUES(author),published_at=VALUES(published_at),is_published=1;

INSERT INTO testimonials(name,role,quote,sort_order,is_published) SELECT 'Francisco Alisson','Aluno','Minha jornada com a Live Idiomas começou por indicação de uma colega de trabalho. Atualmente, estou no segundo semestre do nível "Midway" (equivalente ao intermediário) e tive a oportunidade de apresentar um trabalho científico em um congresso internacional. O número reduzido de alunos por turma fez toda a diferença.',0,1 FROM DUAL WHERE NOT EXISTS (SELECT 1 FROM testimonials WHERE name='Francisco Alisson');
INSERT INTO testimonials(name,role,quote,sort_order,is_published) SELECT 'Sara','Aluna','Minha experiência com a Live tem sido excelente. A equipe foi sempre muito prestativa e acolhedora. A minha professora, a Mich, sempre foi um amor de pessoa, o que tornou a prática do inglês algo ainda mais leve e divertido!',1,1 FROM DUAL WHERE NOT EXISTS (SELECT 1 FROM testimonials WHERE name='Sara');
INSERT INTO testimonials(name,role,quote,sort_order,is_published) SELECT 'Simone','Aluna','Nunca consegui chegar a esse nível de entender e falar inglês em toda a minha vida.',2,1 FROM DUAL WHERE NOT EXISTS (SELECT 1 FROM testimonials WHERE name='Simone');
INSERT INTO testimonials(name,role,quote,sort_order,is_published) SELECT 'Fernando','Aluno','Sempre quis aprender inglês, e tentei várias vezes. Mas só na LIVE consegui dar passos largos rumo ao inglês! Não apenas pela técnica que utilizam, mas pela amizade e cuidado que facilmente é percebido.',3,1 FROM DUAL WHERE NOT EXISTS (SELECT 1 FROM testimonials WHERE name='Fernando');
INSERT INTO testimonials(name,role,quote,sort_order,is_published) SELECT 'Daniel De Aguiar','Aluno','A LIVE Idiomas me proporciona uma interação real com nativos e uma interação direta com o idioma desde o início do curso.',4,1 FROM DUAL WHERE NOT EXISTS (SELECT 1 FROM testimonials WHERE name='Daniel De Aguiar');
INSERT INTO testimonials(name,role,quote,sort_order,is_published) SELECT 'Isabelle','Aluna','Falar ingles sempre foi um dos meus sonhos e objetivos. Na live encontrei uma escola com boa didática e atenta as minhas necessidades. Obrigada Live idiomas e professora Thaís!',5,1 FROM DUAL WHERE NOT EXISTS (SELECT 1 FROM testimonials WHERE name='Isabelle');
