#include<bits/stdc++.h>
using namespace std;
long long c[10001][10001];
int trace[1001][1001];
int n,m,q;
vector<int>a;
vector<int>b;
void inp(){
	cin>>n>>m>>q;
	for(int i=0;i<m;i++){
		int x,y,z;
		cin>>x>>y>>z;
		c[x][y]=z;
		c[y][x]=z;
	}for(int j=0;j<q;j++){
		int s,t;
		cin>>s>>t;
	a.push_back(s);
	b.push_back(t);
	}
}
void floy(int u ,int v){
	for(int u=1;u<=n;u++)
	for(int v=1;v<=n;v++){
		c[u][v]=1e9+1;
	}
	for(int u=1;u<=n;u++)
	for(int v=1;v<=n;v++)
	for(int k=1;k<=n;k++){
		if(c[u][v]>c[u][k]+c[k][v]){
			c[u][v]= c[u][k]+c[k][v];
			trace[u][v]=v;
		}
	}
}
void truyvet(){
	for(int i=0;i<n;i++)
	cout<<c[a[i]][b[i]];

}

int main(){
	ios::sync_with_stdio(false),cin.tie(0),cout.tie(0);
	freopen("VANCHUYEN.INP","r",stdin);
	freopen("VANCHUYEN.OUT","w",stdout);
		inp();
		for(int i=0;i<n;i++)floy(a[i],b[i]);
		truyvet();
		
	return 0;
}
