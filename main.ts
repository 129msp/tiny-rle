f=require("fs");g=f.readdirSync(i="/input/")[0]
f.writeFileSync(`/output/${g.slice(0,-2)}out`,(f.readFileSync(i+g)+"").replace(/^.*\n|(.)\1*/g,(m,c)=>c?m.length+c:""))