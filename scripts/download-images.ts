import fs from 'fs';
import path from 'path';
import https from 'https';

const images = [
  {
    id: 'tradicional',
    prompt: 'juicy grilled artisanal sausage on a wooden cutting board rustic setting smoky appetizing high quality food photography'
  },
  {
    id: 'queijo',
    prompt: 'juicy grilled artisanal sausage cut open revealing melted provolone cheese oozing out rustic wooden board appetizing high quality food photography'
  },
  {
    id: 'bacon',
    prompt: 'juicy grilled artisanal sausage stuffed with crispy bacon cubes smoky rustic wooden board appetizing high quality food photography'
  },
  {
    id: 'pimenta',
    prompt: 'juicy grilled artisanal sausage with small red biquinho peppers around and inside rustic wooden board appetizing high quality food photography'
  },
  {
    id: 'alho',
    prompt: 'juicy grilled artisanal sausage with roasted garlic cloves rustic wooden board appetizing high quality food photography'
  }
];

const publicDir = path.join(process.cwd(), 'public', 'images');
if (!fs.existsSync(publicDir)) {
  fs.mkdirSync(publicDir, { recursive: true });
}

async function downloadImage(url: string, filepath: string): Promise<void> {
  return new Promise((resolve, reject) => {
    https.get(url, (res) => {
      if (res.statusCode === 301 || res.statusCode === 302) {
        return downloadImage(res.headers.location as string, filepath).then(resolve).catch(reject);
      }
      if (res.statusCode !== 200) {
        reject(new Error(`Failed to download image: ${res.statusCode}`));
        return;
      }
      const fileStream = fs.createWriteStream(filepath);
      res.pipe(fileStream);
      fileStream.on('finish', () => {
        fileStream.close();
        resolve();
      });
    }).on('error', reject);
  });
}

async function main() {
  for (const img of images) {
    const encodedPrompt = encodeURIComponent(img.prompt);
    const url = `https://image.pollinations.ai/prompt/${encodedPrompt}?width=800&height=800&nologo=true`;
    const filepath = path.join(publicDir, `${img.id}.jpg`);
    
    console.log(`Downloading ${img.id}...`);
    try {
      await downloadImage(url, filepath);
      console.log(`Successfully downloaded ${img.id}.jpg`);
    } catch (error) {
      console.error(`Error downloading ${img.id}:`, error);
    }
  }
}

main();
