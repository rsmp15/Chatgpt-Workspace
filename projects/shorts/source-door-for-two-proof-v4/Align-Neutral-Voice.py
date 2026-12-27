from pathlib import Path
import os,json,re
os.environ["HF_HUB_OFFLINE"]="1"; os.environ["TRANSFORMERS_OFFLINE"]="1"
import torch
torch.set_num_threads(4)
from transformers import pipeline,WhisperProcessor,WhisperForConditionalGeneration
p=Path.home()/".cache"/"huggingface"/"hub"/"models--openai--whisper-base"/"snapshots"
modeldir=next(p.iterdir())
proc=WhisperProcessor.from_pretrained(str(modeldir),local_files_only=True)
model=WhisperForConditionalGeneration.from_pretrained(str(modeldir),local_files_only=True)
pipe=pipeline("automatic-speech-recognition",model=model,tokenizer=proc.tokenizer,feature_extractor=proc.feature_extractor,device=-1)
r=pipe("Kokoro-Eric-Neutral-Base-V4.wav",return_timestamps="word",generate_kwargs={"language":"en","task":"transcribe"})
print(json.dumps(r,indent=2));Path("neutral-word-alignment.json").write_text(json.dumps(r,indent=2))

