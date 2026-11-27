#include<bits/stdc++.h>
using namespace std;
int n, m, q;
vector<pair<int,int>> adj[1001];

const int inf = 1e9;

void dijikstra(int s, int t)
{
	vector<long long>d(n+1, inf);
	d[s] = 0;
	priority_queue<pair<int,int>, vector<pair<int, int>>, greater<pair<int, int>>> Q;
	Q.push({0,s});
	while(!Q.empty()){
		pair<int,int> top =  Q.top();
		Q.pop();
		int kc = top.first;
		int u = top.second;
		if(kc > d[u]) continue;
		for(auto it : adj[u]){
			int v = it.first;
			int w = it.second;
			if(d[v] > d[u] +w){
				d[v] = d[u] +w;
				Q.push({d[v],v});
			}
		}	
	}
	if(d[t]==inf) cout << -1 << endl;
	else cout << d[t] << endl; 

}

int main()
{
	freopen("VANCHUYEN.INP", "r", stdin);
	freopen("VANCHUYEN.OUT", "w", stdout);
	cin >> n >> m >> q;
	for(int i=0; i<m; i++){
		int x, y, w; cin >> x >> y >> w;
		adj[x].push_back({y,w});
		adj[y].push_back({x,w});
	}
	while(q--){
		int x, y; cin >> x >> y;
		dijikstra(x,y);
	}
}

