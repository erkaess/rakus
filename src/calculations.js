export const money = n => new Intl.NumberFormat('id-ID', {style:'currency',currency:'IDR',maximumFractionDigits:0}).format(n);
export const pct = n => n.toLocaleString('id-ID',{maximumFractionDigits:1})+'%';
export const number = (n, label, min=0, integer=false) => {
  if (n === '' || n === null || n === undefined || typeof n === 'boolean') throw new Error(label+' wajib diisi.');
  const v=Number(n);
  if (!Number.isFinite(v) || v<min || v>1e12 || (integer&&!Number.isInteger(v))) throw new Error(label+' tidak valid.');
  return v;
};
export function calculate(p) {
  const yieldCount=number(p.yieldCount,'Jumlah porsi',1,true);
  const overhead=number(p.overhead,'Overhead'), labor=number(p.labor,'Tenaga kerja'), price=number(p.price,'Harga jual');
  const items=p.items.map(i=>{
    const cost=number(i.price,'Harga beli')/number(i.pack,'Isi kemasan',0.000001)*number(i.usage,'Pemakaian');
    if(!Number.isFinite(cost)) throw new Error('Biaya bahan tidak valid.');
    return cost;
  });
  const material=items.reduce((s,n)=>s+n,0);
  const total=material+overhead+labor, hpp=total/yieldCount, profit=price-hpp;
  if(!Number.isFinite(total)) throw new Error('Total biaya tidak valid.');
  return {items,material,total,hpp,profit,margin:price?profit/price*100:0,price};
}
export function simulate(p, discount, fee, volume) {
  const c=calculate(p);
  discount=number(discount,'Diskon'); fee=number(fee,'Biaya platform'); volume=number(volume,'Volume',0,true);
  if(discount>100||fee>100) throw new Error('Persentase maksimal 100%.');
  const revenue=c.price*(1-discount/100), platform=revenue*fee/100, net=revenue-platform, profit=net-c.hpp;
  return {revenue,platform,net,profit,margin:revenue?profit/revenue*100:0,total:profit*volume,hpp:c.hpp};
}
