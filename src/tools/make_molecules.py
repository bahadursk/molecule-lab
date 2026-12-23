import json,sys
from rdkit import Chem
from rdkit.Chem import AllChem
out={}
for name,smi in {"Ethene":"C=C","Ethyne":"C#C","Benzene":"c1ccccc1","Ethanoic acid":"CC(=O)O","Paracetamol":"CC(=O)Nc1ccc(O)cc1","Caffeine":"Cn1c(=O)c2c(ncn2C)n(C)c1=O"}.items():
    m=Chem.AddHs(Chem.MolFromSmiles(smi)); AllChem.EmbedMolecule(m,randomSeed=7); AllChem.MMFFOptimizeMolecule(m)
    Chem.Kekulize(m); c=m.GetConformer().GetPositions(); c=c-c.mean(0)
    out[name]={"atoms":[[a.GetSymbol(),*[round(float(v),3) for v in c[a.GetIdx()]]] for a in m.GetAtoms()],
      "bonds":[[b.GetBeginAtomIdx(),b.GetEndAtomIdx(),int(b.GetBondTypeAsDouble())] for b in m.GetBonds()]}
print("const BIGMOLS="+json.dumps(out,separators=(',',':'))+";")
