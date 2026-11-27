#include<bits/stdc++.h>
using namespace std;
int n,m;
const int oo=99999;
void nhap(){
	cin>>n>>m;
	for(int i=1;i<=m;i++){
		int x,y; cin>>x>>y>>w;
		b[x].push_back({y,w});
		b[y]..push_back({x,w});
	}
}
int main()
