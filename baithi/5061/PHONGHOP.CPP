#include <bits/stdc++.h>
using namespace std;
#define MAX 10001
#define INF 1e9
#define ll long long
#define F(i,a,b) for(long long i=a;i<=b;i++)
ll n, a[MAX], b[MAX], c[MAX];
int main(){
	freopen("PHONGHOP.INP","r",stdin);
	freopen("PHONGHOP.OUT", "w", stdout);
	cin>>n;
	F(i,1,n){
		cin>>a[i]>>b[i];
		c[i]=1;
	}
	cout<<endl;
	F(i,1,n)
		F(j,i+1, n)
			if(a[i]>a[j]){
				int t=a[i];
				a[i]=a[j];
				a[j]=t;
				t= b[i];
				b[i]= b[j];
				b[j]=t;
			}
	F(i,1,n)
		F(j,i+1,n)
			if(a[i]<=b[j] and b[i]<=a[j])
				c[i]++;	
	F(i,1,n)
		cout<<c[i]<<" ";
	int max=0;
	F(i,1,n)
		if(c[i]>max)
			max=c[i];
	cout<<max;
}
