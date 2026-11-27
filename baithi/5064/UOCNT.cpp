#include<bits/stdc++.h>
using namespace std;
string a;
string b;
int r;
void nhap(){
	cin>>a;
}
void xl(){
	r=0;
	for(int i=0;i<a.size();i++){
	if(a[i]!=1&&a[i]==2&&a[i]%a[i]==0&&a[i]%1==0)
	cout<<a[i];
	 b[i]=a[i];
  // cout<<b[i];
    r+=b[i];
	cout<<7;
}}
int main(){
	ios_base::sync_with_stdio();
	cin.tie(0);
	cout.tie(0);
	freopen("UOCNT.INP","r",stdin);
	freopen("UOCNT.OUT","w",stdout);
	nhap();
	xl();
}
