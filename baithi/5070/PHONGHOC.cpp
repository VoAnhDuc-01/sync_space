#include <bits/stdc++.h>
using namespace std;
const int maxn=1e6+1;
int n,maxc,dem=0,trace[maxn];
int f[maxn];
struct re{
	int bd,kt;
};
re a[maxn];
vector<int>b;
void doc(){
	cin>>n;
	for(int i=1;i<=n;i++){
		cin>>a[i].bd>>a[i].kt;
	}
}
void qhd(){
	f[0]=0;
	a[0].bd=-1e6+1;
	a[0].kt=-1e6+1;
	a[n+1].bd=1e6+1;
	a[n+1].kt=1e6+1;
	for(int i=1;i<=n+1;i++){
		maxc=0;
		for(int j=0;j<i;j++){
			if(f[maxc]<f[j]&&a[j].kt<=a[i].bd) maxc=j;
		}
		f[i]=f[maxc]+1;
		trace[i]=maxc;
	}
	cout<<f[n+1]-1<<endl;
	int u=n+1;
	while(u!=0){
		u=trace[u];
		b.push_back(u);
	}
	for(int i=b.size()-2;i>=0;i--){
		cout<<b[i]<<endl;
	}
}
int main(){
	freopen ("PHONGHOC.inp","r",stdin);
	freopen ("PHONGHOC.out","w",stdout);
	doc();
	qhd();
}
