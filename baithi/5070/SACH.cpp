#include <bits/stdc++.h>
using namespace std;
const int maxn=1e3+1;
int n,u,v;
string s;
bool f[maxn][maxn];
void qhd(){
	int k=s.size();
	s=" "+s;
	for(int i=1;i<=k;i++){
		f[i][i]=1;
		if(s[i]==s[i+1]&&i<k) f[i][i+1]=1;
	}
	for(int l=2;l<=k;l++){
		for(int i=1;i<=k-l;i++){
			int j=i+l;
			if(s[i]==s[j]) f[i][j]=f[i+1][j-1];
			else f[i][j]=0;
		}
	}
}
void doc(){
	cin>>s;
	qhd();
	cin>>n;
	while(n--){
		cin>>u>>v;
		if(f[u][v]) cout<<1<<endl;
		else cout<<0<<endl;
	}
}
int main(){
	freopen("SACH.inp","r",stdin);
	freopen("SACH.out","w",stdout);
	doc();
}
