INSTRUÇÕES PARA ADICIONAR VÍDEOS
=================================

1. Crie uma pasta chamada "videos" dentro da pasta "public":
   public/videos/

2. Adicione seus vídeos MP4 nesta pasta com os seguintes nomes:
   - video1.mp4
   - video2.mp4
   - video3.mp4
   - video4.mp4
   - video5.mp4
   - video6.mp4
   - video7.mp4
   - video8.mp4
   - video9.mp4
   - video10.mp4
   - video11.mp4
   - video12.mp4

3. Para adicionar mais slides ou modificar os vídeos:
   - Edite o arquivo src/data/slides.ts
   - Adicione novos objetos ao array slideData com os caminhos dos vídeos

4. Recomendações para otimização dos vídeos:
   - Use formato MP4 com codec H.264
   - Resolução recomendada: 1920x1080 ou 1280x720
   - Taxa de bits: 2-5 Mbps para boa qualidade com carregamento rápido
   - Considere usar ferramentas como FFmpeg para comprimir:
     ffmpeg -i input.mp4 -c:v h264 -crf 23 -preset fast -c:a aac output.mp4

5. Para testar localmente:
   npm install
   npm run dev

6. Para fazer deploy no Vercel:
   - Faça commit do código no GitHub
   - Conecte o repositório ao Vercel
   - O deploy será automático

ESTRUTURA DOS ARQUIVOS DE VÍDEO:
public/
  videos/
    video1.mp4
    video2.mp4
    video3.mp4
    video4.mp4
    video5.mp4
    video6.mp4
    video7.mp4
    video8.mp4
    video9.mp4
    video10.mp4
    video11.mp4
    video12.mp4