#include <ggml-backend.h>
// One model per local launcher. Read length-prefixed little-endian PCM, return one UTF-8 line per utterance.
#include <whisper.h>
#include <cstdio>
#include <string>
#include <vector>
#include <cstdint>

int main(int argc,char** argv){
 if(argc!=2)return 1;
 ggml_backend_load_all();
 auto *ctx=whisper_init_from_file_with_params(argv[1],whisper_context_default_params());
 if(!ctx)return 2;
 puts("ready");fflush(stdout);
 uint32_t bytes;
 while(fread(&bytes,4,1,stdin)==1){
   char lang[3]={};
   if(bytes>400000 || bytes%2 || fread(lang,1,2,stdin)!=2)break;
   std::vector<int16_t> raw(bytes/2);
   if(fread(raw.data(),1,bytes,stdin)!=bytes)break;
   std::vector<float> samples(raw.size());
   for(size_t i=0;i<raw.size();i++)samples[i]=raw[i]/32768.f;
   auto p=whisper_full_default_params(WHISPER_SAMPLING_GREEDY);
   p.no_context=true;p.no_timestamps=true;p.single_segment=true;
   p.print_progress=false;p.print_realtime=false;p.print_timestamps=false;
   p.language=lang;p.temperature_inc=0;p.greedy.best_of=1;
   if(whisper_full(ctx,p,samples.data(),(int)samples.size()))break;
   std::string text;
   for(int i=0;i<whisper_full_n_segments(ctx);i++)text+=whisper_full_get_segment_text(ctx,i);
   for(auto &c:text)if(c=='\n'||c=='\r')c=' ';
   puts(text.c_str());fflush(stdout);
 }
 whisper_free(ctx);
}
