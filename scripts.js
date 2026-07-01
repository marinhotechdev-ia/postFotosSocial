document.addEventListener('DOMContentLoaded', () => {
    // 1. Seletores
    const btnLike = document.getElementById('btn-like');
    const postPhoto = document.getElementById('post-photo');
    const btnCommentToggle = document.getElementById('btn-comment-toggle');
    const commentForm = document.getElementById('comment-form');
    const commentsList = document.getElementById('comments-list');
    const txtComentario = document.getElementById('txtComentario');

    // 2. Sistema de Like/Dislike
    let isLiked = false;

    const toggleLike = () => {
        isLiked = !isLiked;
        btnLike.src = isLiked ? 'icones/coracao_red.png' : 'icones/coracao.png';
    };

    // Evento 1 (Clique no ícone)
    btnLike.addEventListener('click', toggleLike);

    // Evento 2 (Double-Click na Foto - apenas curte)
    postPhoto.addEventListener('dblclick', () => {
        if (!isLiked) toggleLike();
    });

    // 3. Exibição do Formulário de Comentários
    btnCommentToggle.addEventListener('click', () => {
        const isHidden = commentForm.style.display === 'none';
        commentForm.style.display = isHidden ? 'flex' : 'none';
        
        if (isHidden) {
            txtComentario.focus();
        }
    });

    // 4. Sistema de Inserção de Comentários
    let commentCount = 0;
    const players = ['Vinicius Jr🇧🇷', 'Mbappé🇫🇷', 'Haaland🇳🇴', 'Bellingham🇬🇧'];

    commentForm.addEventListener('submit', (e) => {
        e.preventDefault(); // Evita o reload da página
        
        const commentText = txtComentario.value.trim();
        if (!commentText) return;

        // Cria a estrutura do novo comentário dinamicamente
        const newCommentDiv = document.createElement('div');
        newCommentDiv.classList.add('comentario');

        const authorSpan = document.createElement('span');
        
        // Lógica de nomes de autores
        if (commentCount % 4 < 2) {
            authorSpan.textContent = 'Diogo Marinho Silva';
        } else {
            const randomPlayer = players[Math.floor(Math.random() * players.length)];
            authorSpan.textContent = randomPlayer;
        }
        commentCount++;

        const textP = document.createElement('p');
        textP.textContent = commentText;

        // Monta o comentário e anexa à lista (append)
        newCommentDiv.appendChild(authorSpan);
        newCommentDiv.appendChild(textP);
        commentsList.appendChild(newCommentDiv);

        // Reset: Limpa o campo após o envio
        txtComentario.value = '';
    });
});
