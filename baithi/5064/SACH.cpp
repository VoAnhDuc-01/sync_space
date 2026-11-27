#include<bits/stdc++.h>
using namespace std;
int n;
string a;
string b;
void nhap(){
	cin>>n;
	for(int i=0;i<n;i++)
	cin>>a;
}
void xl(){
   	for(int i=0;i<a.size();i++)
	for(int i=a.size();i<=0;i--)
      	if(a[i]==b[i])
	cout<<b[i];}
int main(){
		ios_base::sync_with_stdio();
	cin.tie(0);
	cout.tie(0);
	freopen("SACH.INP","r",stdin);
	freopen("SACH.OUT","w",stdout);
	nhap();
	xl();
}
