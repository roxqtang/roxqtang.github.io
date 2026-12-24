const mail='qt2094@nyu.edu',resume='Qiance-Tang-Resume.pdf?v=2'
const work=[
['EgoEverything','ECCV 2026','EgoEverything: A Benchmark for Human Behavior–Inspired Long-Context Egocentric Video Understanding in AR Environment','Qiance Tang, Ziqi Wang, Jieyu Lin, Ziyun Li, Barbara De Salvo, Sai Qian Zhang','How well do video models understand what a person notices over a day? We used gaze to guide questions about more than 100 hours of first-person video.','I developed a scene clustering and captioning pipeline and built an agent workflow to generate question–answer pairs from everyday recordings.','https://arxiv.org/pdf/2604.08342','https://sai-lab-nyu.github.io/EgoEverything/','https://huggingface.co/datasets/roxqtang/EgoEverything',null,[1208,980,"Two first-person video sequences with questions about objects and earlier actions."],'2026-04-09'],
['UTOPI','NeurIPS 2026','UTOPI: Efficient Egocentric Long-Video Understanding in AR via User-Guided Token Pre-Compression','Ziqi Wang, Su Chen, Qiance Tang, Jieyu Lin, Ziyun Li, Barbara De Salvo, Sai Qian Zhang','Much of a wearable camera’s field of view stays the same between frames. UTOPI uses gaze and head motion to decide which visual tokens to keep.','I worked on motion- and gaze-aware token pruning and built evaluation examples grounded in human attention.','https://arxiv.org/pdf/2611.11562','https://sai-lab-nyu.github.io/utopi/',null,null,[1245,475,"Video encoding, gaze-aware token selection and compression of overlapping views."],'2026-11-08'],
['FoSAM','WACV 2027 · Oral','Foveated Segment Anything','Ziqi Wang, Tianhua Xia, Haiyu Wang, Zhenyuan Dong, Qiance Tang, Jieyu Lin, Ziyun Li, Barbara De Salvo, Sai Qian Zhang','Where should an AR headset spend its limited compute? FoSAM uses eye tracking to concentrate segmentation on the parts of a scene the wearer is looking at.','I tested token padding and decoding strategies, trained baseline models and improved the data extraction pipeline.','https://www.saiqianzhang.com/gallery/FoSAM_WACV.pdf',null,null,'https://github.com/SAI-Lab-NYU/FoSAM',[1300,411,"FoSAM uses gaze to guide adaptive sampling before segmentation."],'2027'],
['Spatial Reasoning','arXiv · 2025','Enhancing Spatial Reasoning in Vision-Language Models via Chain-of-Thought Prompting and Reinforcement Learning','Binbin Ji, Siddharth Agrawal, Qiance Tang, Yvonne Wu','Can a vision-language model tell which object is closer, count instances and infer relative direction? We compared prompting and training strategies on these skills.','I evaluated spatial judgments and investigated chain-of-thought prompting, supervised fine-tuning and reinforcement learning.','https://arxiv.org/pdf/2507.13362',null,null,null,[1122,686,"Raw and smoothed spatial reasoning accuracy over training steps."],'2025-07-06']
]
const bio='I study how machines learn from what people see and do. My work connects first-person video understanding, gaze-aware perception for augmented reality, and action learning for robots.'
const education=[['Doctoral Studies','PhD in Computer Science and Technology, AI track','Admitted'],['New York University','MS in Computer Science, Artificial Intelligence track','2024-09','2026-05'],['Baylor University','BS in Applied Mathematics, minor in Business Administration','2018-09','2022-05']]
const wam='I built a TinyDiT robot policy to study how visual pretraining shapes action learning. I’m testing whether learned queries can use fewer visual tokens while keeping the policy robust to disturbances.'
const experience={
 Research:[
  ['World Action Models','Ongoing','',wam],
  ['SAIL','Nov 2025 – Mar 2026','New York University','I worked on a training-free method for generating video from a single image. We used key frames to guide the order of actions and keep the subject consistent across clips.'],
  ['UTOPI','Sep – Nov 2025','New York University'],
  ['EgoEverything','May – Sep 2025','New York University'],
  ['FoSAM','Jan – May 2025','New York University'],
  ['Spatial Reasoning','Jan – May 2025','New York University'],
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
const studies=education.filter(e=>e[3]).flatMap(([name,degree,start,end])=>[
 [end,name,'Graduated · '+degree.slice(0,2),degree],[start,name,'Started '+degree.slice(0,2),degree]
])
const milestones=studies.concat(work.map(w=>[w[11],w[0],w[11].length===4?'Accepted · '+w[1]:w[1].startsWith('arXiv')?'arXiv preprint':'arXiv preprint · '+w[1]]).sort((a,b)=>b[0].localeCompare(a[0])))
