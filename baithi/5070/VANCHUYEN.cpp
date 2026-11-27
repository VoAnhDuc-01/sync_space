#include <bits/stdc++.h>
using namespace std;
const int maxn=1e6+1;
int n,m,k;
bool f[maxn];
int d1[maxn];
struct re{
	int s,w;
};
vector<re>adj[maxn];
struct cmp{
	bool operator ()(re a, re b){
		return a.w>b.w;
	}
};
void dijktra(int u,int v){	
	priority_queue<re,vector<re>,cmp>q;
	for(int i=1;i<=n;i++){
		f[i]=1;
		d1[i]=maxn;
	}
	f[u]=0;
	d1[u]=0;
	re d;
	d.s=u;d.w=0;
	q.push(d);
	while(!q.empty()){
		int h=q.top().s;
		q.pop();
		f[h]=0;
		for(int i=0;i<adj[h].size();i++){
			int hh=adj[h][i].s;
			if(f[hh]&&d1[hh]>d1[h]+adj[h][i].w){
				d1[hh]=d1[h]+adj[h][i].w;
				d.s=hh;d.w=d1[hh];
				q.push(d);
			}
		}
	}
	if(d1[v]==maxn) cout<<-1<<endl;
	else cout<<d1[v]<<endl;
}
void doc(){
	re d;
	int u,v,w;
	cin>>n>>m>>k;
	for(int i=1;i<=m;i++){
		cin>>u>>v>>w;
		d.s=v;d.w=w;
		adj[u].push_back(d);
		d.s=u;
		adj[v].push_back(d);
	}
	for(int i=1;i<=k;i++){
		cin>>u>>v;
		dijktra(u,v);
	}
}
int main(){
	freopen("VANCHUYEN.inp","r",stdin);
	freopen("VANCHUYEN.out","w",stdout);
	doc();
}
