#include<bits/stdc++.h>
using namespace std;
int s[1000000],p[1000000],n,t[100000],l[1000000][1000000];
void nhap(){
	cin>>n;
	for(int i=1;i<=n;i++)
	cin>>s[i]>>p[i];
}
void intt(){
	for(int i=2;i<=s[i];i++)
	l[i][0]=-9999;
	for(int j=2;j<=p[j];j++)
	l[0][j]=-9999;
}
void QHD(){
	for(int i=1;i<=s[i];i++){
		for(int j=1;j<=p[j];j++){
		if(p[j]>=s[i])
		l[i][j]=max(l[i-1][j],l[i-1][j-s[i]]+t[i]);}
	else
		l[i][j]=l[i-1][j];}
	}
int main(){
		ios_base::sync_with_stdio();
	cin.tie(0);
	cout.tie(0);
	freopen("PHONGHOP.INP","r",stdin);
	freopen("PHONGHOP.OUT","w",stdout);
	nhap();
	intt();
	QHD();
}
