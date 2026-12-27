from pathlib import Path
import os,json
os.environ["HF_HUB_OFFLINE"]="1";os.environ["TRANSFORMERS_OFFLINE"]="1"
import torch
torch.set_num_threads(4)
from transformers import pipeline,WhisperProcessor,WhisperForConditionalGeneration
p=Path.home()/".cache"/"huggingface"/"hub"/"models--openai--whisper-base"/"snapshots";modeldir=next(p.iterdir())
proc=WhisperProcessor.from_pretrained(str(modeldir),local_files_only=True);model=WhisperForConditionalGeneration.from_pretrained(str(modeldir),local_files_only=True)
pipe=pipeline("automatic-speech-recognition",model=model,tokenizer=proc.tokenizer,feature_extractor=proc.feature_extractor,device=-1,chunk_length_s=25,stride_length_s=(3,3))
for src,dest in [("Episode06-Exact-Guide-Narration.wav","word-alignment.json"),("Episode06-Neutral-Eric.wav","neutral-word-alignment.json")]:
 r=pipe(src,return_timestamps="word",generate_kwargs={"language":"en","task":"transcribe"});Path(dest).write_text(json.dumps(r,indent=2));print(src,len(r["chunks"]),r["text"],flush=True)

