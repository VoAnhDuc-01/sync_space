	#include<bits/stdc++.h>
	using namespace std;
	ifstream fi("PHONGHOP.INP");
	ofstream fo("PHONGHOP.OUT");
	int n,vet[10000000];
	pair<int,int> p[10000000];
	vector <int> x;
	
void sx(){
	for(int i=0;i<n-1;i++){
		for(int j=i+1;j<n;j++){
			if(p[i].second>p[j].second){
				swap(p[i],p[j]);
				swap(vet[i],vet[j]);
			} 
		}
	}
}	
	
int main(){
	fi>>n;
	for(int i=0;i<n;i++){
		fi>>p[i].first>>p[i].second;
		vet[i]=i+1;
	}
	sx();
	int l=p[0].second;
	x.push_back(vet[0]);
	for(int i=1;i<n;i++){
		if(p[i].first>=l){
			l=p[i].second;
			x.push_back(vet[i]);
		}
	}
	fo<<x.size()<<endl;
	for(int i=0;i<x.size();i++){
		fo<<x[i]<<endl;
	}
	return 0;
}
