   program tong_uoc_nguyen_to;
uses crt;
var n,i,s,t,k :longint;
        kt:boolean;
        f1,f2: text;
BEGIN
clrscr;
assign(f1,'UOCNT.INT');
reset(f1);
Readln(f1,n);
close(f1);
assign(f2,'UOCNT.OUT');
rewrite(f2);
if n<= 1 then write(f2,'Nhap sai dieu kien. Hay nhap lai');
 s:=0; k:=0;
For i:= 2 to n do
 if n mod i= 0 then
  for t:=2 to i do
  begin
  if i mod t = 0 then
  begin
    for k:=t to i-1 do
   if i mod k = 0 then kt:=false;
  if kt = true then  s:=s+t;
  end; end;
  write(f2,s);
  close(f2);
  readln;
END.