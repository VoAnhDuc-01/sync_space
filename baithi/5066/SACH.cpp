#include<bits/stdc++.h>
using namespace std;
string s;
int n;
int x,y;
pair<int,int> p;
void inp(){
	getline(cin,s);
	cin>>n;
	for(int i=1;i<=n;i++){	
		cin>>x>>y;
		int mid=(x+y)/2;
		if((x+y)%2==0){
		
		if(s[x]==s[mid+(mid-x)]) cout<<1<<endl;
		else cout<<1<<endl;
	}
	if((x+y)%2!=0){
		int mid1=(x+y)/2+1;
		int mid2=(x+y)/2;
		if(mid1!=mid2) cout<<0<<endl;
		else {
			if(s[x]==s[mid1+mid1-x]) cout<<1<<endl;
			else cout<<0<<endl;
		}
	}
}
}
int main(){
	ios::sync_with_stdio(false),cin.tie(0),cout.tie(0);
	freopen("SACH.INP","r",stdin);
	freopen("SACH.OUT","w",stdout);
    inp();

	return 0;
}
