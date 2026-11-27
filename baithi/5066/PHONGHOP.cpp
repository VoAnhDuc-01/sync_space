#include<bits/stdc++.h>
using namespace std;
long long n,k;
vector<int>a;
vector<int>b;
void inp(){
	cin>>n;
	for(int i=1;i<=n;i++){
		int x,y;
		cin>>x>>y;
a.push_back(x);
b.push_back(y);
	}
}
void process(){
	for(int i=0;i<n;i++){
		if(a[i]!=b[i+1]&&a[i]!=a[i+1]) k++;
	}
}
int main(){
	freopen("PHONGHOP.INP","r",stdin);
	freopen("PHONGHOP.OUT","w",stdout);
	inp;
	process();
	cout<<k;
	
return 0;
}
