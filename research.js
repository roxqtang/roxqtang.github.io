const mail='qt2094@nyu.edu',resume='Qiance-Tang-Resume.pdf'
const work=[
['EgoEverything','ECCV 2026','EgoEverything: A Benchmark for Human Behavior–Inspired Long-Context Egocentric Video Understanding in AR Environment','Qiance Tang, Ziqi Wang, Jieyu Lin, Ziyun Li, Barbara De Salvo, Sai Qian Zhang','How well do video models understand what a person notices over a day? We used gaze to guide questions about more than 100 hours of first-person video.','I developed a scene clustering and captioning pipeline and built an agent workflow to generate question–answer pairs from everyday recordings.','https://arxiv.org/pdf/2604.08342','https://sai-lab-nyu.github.io/EgoEverything/','https://huggingface.co/datasets/roxqtang/EgoEverything'],
['UTOPI','NeurIPS 2026','UTOPI: Efficient Egocentric Long-Video Understanding in AR via User-Guided Token Pre-Compression','Ziqi Wang, Su Chen, Qiance Tang, Jieyu Lin, Ziyun Li, Barbara De Salvo, Sai Qian Zhang','Much of a wearable camera’s field of view stays the same between frames. UTOPI uses gaze and head motion to decide which visual tokens to keep.','I worked on motion- and gaze-aware token pruning and built evaluation examples grounded in human attention.','https://arxiv.org/pdf/2611.11562','https://sai-lab-nyu.github.io/utopi/'],
['FoSAM','WACV 2027 · Oral','Foveated Segment Anything','Ziqi Wang, Tianhua Xia, Haiyu Wang, Zhenyuan Dong, Qiance Tang, Jieyu Lin, Ziyun Li, Barbara De Salvo, Sai Qian Zhang','Where should an AR headset spend its limited compute? FoSAM uses eye tracking to concentrate segmentation on the parts of a scene the wearer is looking at.','I tested token padding and decoding strategies, trained baseline models and improved the data extraction pipeline.','https://www.saiqianzhang.com/gallery/FoSAM_WACV.pdf',null,null,'https://github.com/SAI-Lab-NYU/FoSAM'],
['Spatial Reasoning','arXiv · 2025','Enhancing Spatial Reasoning in Vision-Language Models via Chain-of-Thought Prompting and Reinforcement Learning','Binbin Ji, Siddharth Agrawal, Qiance Tang, Yvonne Wu','Can a vision-language model tell which object is closer, count instances and infer relative direction? We compared prompting and training strategies on these skills.','I evaluated spatial judgments and investigated chain-of-thought prompting, supervised fine-tuning and reinforcement learning.','https://arxiv.org/pdf/2507.13362'],
['Diffusion Models','Applied and Computational Engineering · 2025','Analyzing Diffusion Models: Transformer Integration and Prompt Optimization for Text-To-Image Generation','Qiance Tang','How does prompt structure change the alignment between generated images and the requested content?','I compared diffusion architectures and measured text–image alignment using CLIPScore across different prompt structures.','https://file.ewadirect.com/press/media/62b86b6f2d324ca0b6a3219f393d9857.marked_d4Lzpvf.pdf','https://doi.org/10.54254/2755-2721/2025.20804']
]
const bio='I study how machines learn from what people see and do. My work connects first-person video understanding, gaze-aware perception for augmented reality, and action learning for robots.'
const education=[['Doctoral Studies','PhD in Computer Science and Technology, AI track','Admitted'],['New York University','MS in Computer Science, Artificial Intelligence track','September 2024 – May 2026'],['Baylor University','BS in Applied Mathematics, minor in Business Administration','September 2018 – May 2022']]
const wam='I built a TinyDiT robot policy to study how visual pretraining shapes action learning. I’m testing whether learned queries can use fewer visual tokens while keeping the policy robust to disturbances.'
const experience={
 Research:[
  ['World Action Models','Ongoing','',wam],
  ['SAIL','Nov 2025 – Mar 2026','New York University','I worked on a training-free method for generating video from a single image. We used key frames to guide the order of actions and keep the subject consistent across clips.'],
  ['UTOPI','Sep – Nov 2025','New York University'],
  ['EgoEverything','May – Sep 2025','New York University'],
  ['FoSAM','Jan – May 2025','New York University'],
  ['Spatial Reasoning','Jan – May 2025','New York University'],
  ['Diffusion Models','Aug – Dec 2024','New York University'],
  ['Algorithms for Large Matrices','Jan – May 2022','Baylor University','I used MATLAB to study how iterative solvers can find vectors in the null space of a large sparse matrix. Under Professor Ronald Morgan’s supervision, I adapted the solver to use MINRES.']
 ],
 Projects:[
  ['Doctor Assistant','Sep – Dec 2024','New York University','I led a team that fine-tuned language models on medical question answering. We compared LoRA and QLoRA using ROUGE scores and human review.'],
  ['AI Personal Assistant','Sep – Dec 2024','New York University','I led a team that built a Streamlit assistant combining object detection, image captioning and video understanding.'],
  ['Joint Embedding Predictive Architecture (JEPA)','Sep – Dec 2024','New York University','I used vision transformers to predict the position of a ball. I added variance and covariance losses to prevent representation collapse and tuned the model with Hyperband.']
 ],
 Industry:[
  ['Trax China (LenzTech)','Jul – Dec 2023','Assistant Algorithm Engineer','I evaluated image recognition and object detection models for retail monitoring, prepared training data and helped integrate the models into an existing system.']
 ]
}
